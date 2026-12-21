import {prepare, heightAt} from './world.mjs'

function requireThat(ok, message) {
  if (!ok) throw Error(message)
}

const rounded = value => Number(value.toFixed(4))
const at = (f,x,z) => x >= f.x && x <= f.X && z >= f.z && z <= f.Z

// The authoring file owns references. Every downstream tool receives ordinary v1 data.
export function compilePlan(plan) {
  const {levels, floors, spots, solids = [], lights = [], routes, returnTrips = false, ...base} = plan
  requireThat(base.version === 1, 'Expected plan version 1')
  requireThat(levels && typeof levels === 'object' && !Array.isArray(levels) &&
    Object.keys(levels).length, 'Define named heights in levels')
  for (const [name,h] of Object.entries(levels))
    requireThat(name.trim() && Number.isFinite(h), 'Invalid elevation for level '+name)
  requireThat([floors,spots,solids,lights,routes].every(Array.isArray),
    'A plan needs floors, spots and routes arrays. Optional solids and lights must be arrays.')
  requireThat(typeof returnTrips === 'boolean', 'returnTrips must be boolean')
  function elevation(name) {
    requireThat(typeof name === 'string' && Object.hasOwn(levels,name), 'Unknown level '+name)
    return levels[name]
  }
  if (base.water !== undefined) base.water = elevation(base.water)
  const terrain = floors.map(f => ({
    ...f, y:elevation(f.y), ...(f.end === undefined ? {} : {end:elevation(f.end)})
  }))
  // Validate and normalize terrain before interpolating anchors.
  const w = prepare({...base, floors:terrain, spots:[['temporary',0,0,0]]})
  const elevationReport = auditElevation(w)
  const byName = new Map(w.floors.map(f => [f.name,f]))
  requireThat(byName.size === terrain.length, 'Floor names must be unique in a plan')
  function support(name,x,z) {
    const f = byName.get(name)
    requireThat(f, 'Unknown floor '+name)
    requireThat(Number.isFinite(x) && Number.isFinite(z) && at(f,x,z),
      'Point ['+x+', '+z+'] outside '+name)
    return heightAt(f,x,z)
  }
  function anchor({on,height,...item}, lamp) {
    const {x,z,X,Z} = item
    requireThat(!('y' in item || 'top' in item) && Number.isFinite(height) && height > 0,
      'Use on and positive height instead of absolute y/top on '+on)
    const y = support(on,x,z)
    if (lamp) {
      const top = y+height
      requireThat(height > .2 && !w.floors.some(f => at(f,x,z) &&
        heightAt(f,x,z) > y+1e-6 && heightAt(f,x,z)-f.thickness < top+.22),
        'Lamp on '+on+' crosses another floor or is too short')
      return {...item,y:top}
    }
    requireThat(support(on,X,Z) === y, 'Give '+(item.name || item.kind)+' a flat foundation on '+on)
    return {...item,y,top:y+height}
  }
  const raw = {...base, floors:terrain, solids:solids.map(b => anchor(b,false)),
    lights:lights.map(l => anchor(l,true)),
    spots:spots.map(([name,x,z,on,...extra]) => [name,x,z,support(on,x,z),...extra])}
  const paths = routes.map((path,i) => {
    requireThat(Array.isArray(path) && path.length >= 2, 'Invalid route '+(i+1))
    return path.map(([x,z,on,...tail]) => [x,z,support(on,x,z),...tail])
  })
  const open = paths.filter(p => p.at(-1).length === 3)
  requireThat(open.length, 'A plan needs a passable route')
  if (returnTrips) paths.push(...open.map(p => [...p].reverse()))
  return {raw, routes:paths, elevation:elevationReport}
}

// A plan models distinct walkable layers. Overlapping patches must leave usable space.
// Linear height differences reach their extrema at corners of the overlap.
export function auditElevation({floors,player}) {
  const connectors = [], crossings = []
  for (const [i,f] of floors.entries()) {
    if (f.axis) {
      const run = f.axis === 'x' ? f.X-f.x : f.Z-f.z
      const width = f.axis === 'x' ? f.Z-f.z : f.X-f.x
      const rise = f.end-f.y, grade = Math.abs(rise)/run
      requireThat(width >= 2*player.radius, f.name+' is narrower than the player')
      requireThat(grade*player.radius <= player.step+1e-6,
        f.name+' is too steep for the player footprint. Extend the run to at least '+
        (Math.ceil(Math.abs(rise)*player.radius/player.step*100)/100)+' m.')
      connectors.push({floor:f.name,run:rounded(run),rise:rounded(rise),gradePercent:rounded(100*grade)})
    } else {
      requireThat(!['stairs','ramp'].includes(f.type), f.name+' needs an axis and end level')
    }
    for (const b of floors.slice(0,i)) {
      const x = Math.max(f.x,b.x), X = Math.min(f.X,b.X)
      const z = Math.max(f.z,b.z), Z = Math.min(f.Z,b.Z)
      if (X <= x || Z <= z) continue
      const diff = [[x,z],[x,Z],[X,z],[X,Z]].map(([a,c]) => heightAt(f,a,c)-heightAt(b,a,c))
      const [upper,lower] = diff[0] > 0 ? [f,b] : [b,f]
      const gap = (upper === f ? Math.min(...diff) : -Math.max(...diff))-upper.thickness
      requireThat(gap >= player.height-1e-6, upper.name+' over '+lower.name+
        ' has '+rounded(gap)+' m minimum headroom, need '+player.height+' m. Adjust levels or trim the overlap.')
      crossings.push({upper:upper.name,lower:lower.name,headroom:rounded(gap),spare:rounded(gap-player.height)})
    }
  }
  return {connectors,crossings}
}
