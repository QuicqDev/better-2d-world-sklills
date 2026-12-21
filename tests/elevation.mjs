// Run from any directory with Node 18+. All generated files are temporary.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {load} from '../skills/hd2d-world-builder/scripts/check-world.mjs'
import {auditElevation,compilePlan} from '../skills/hd2d-world-builder/scripts/elevation.mjs'
import {prepare,check,stand,move} from '../skills/hd2d-world-builder/scripts/world.mjs'
import {geometry} from '../skills/hd2d-world-builder/scripts/geometry.mjs'

const root=fileURLToPath(new URL('../skills/hd2d-world-builder/',import.meta.url))
const source=path.join(root,'examples/cairnfall/plan.json')
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'))
const plan=read(source)
const evaluate=edit=>{
  const draft=structuredClone(plan)
  edit(draft)
  const {raw,routes}=compilePlan(draft)
  const world=prepare(raw)
  const audit=auditElevation(world)
  return {world,routes,audit,report:check(world,routes)}
}
const complex=load(path.join(root,'examples/highwater/plan.json'))
assert.equal(complex.report.passedSegments,206)
assert.equal(complex.report.blockedAsExpected,4)
assert.equal(complex.report.connectors.length,18)
assert.deepEqual(complex.report.untestedFloors,[])
assert.equal(complex.report.floorsVisited,44)
assert.ok(check(complex.w,[complex.routes[0]]).untestedFloors.includes('Crown Bridge'))
for(const [height,name] of [[-2,'Old Cut'],[5.2,'Guild Bridge'],[12.4,'Crown Bridge']]){
  assert.equal(stand(complex.w,0,-5,height).floor.name,name)
}
const visited=new Set(complex.plan.routes.filter(r=>r.at(-1).length===3).flatMap(r=>r.map(p=>p[2])))
assert.deepEqual(complex.w.floors.filter(f=>!visited.has(f.name)).map(f=>f.name),[])
const first=load(source)
assert.equal(first.report.passedSegments,42)
assert.equal(first.report.blockedAsExpected,2)
assert.deepEqual(first.report.crossings,[{upper:'Copper Span',lower:'Lock Road',headroom:3.2,spare:1.4}])
assert.deepEqual(first.routes[4],[...first.routes[0]].reverse())
assert.equal(stand(first.w,0,0,-1.2).floor.name,'Lock Road')
assert.equal(stand(first.w,0,0,2.4).floor.name,'Copper Span')
assert.equal(stand(first.w,5,10,-1.6),null)
const raised=evaluate(p=>p.levels.market=3)
assert.equal(raised.audit.crossings[0].headroom,3.8)
assert.equal(raised.world.solids.find(b=>b.name==='Glassworks').top,8.3)
assert.equal(raised.world.lights[0].y,5.1)
assert.equal(raised.world.lights[2].y,first.w.lights[2].y)
assert.equal(raised.world.spots[1][3].toFixed(1),'0.9')
assert.equal(raised.report.passedSegments,42)
assert.equal(raised.routes[1][4][2],3)
assert.equal(raised.routes[1].at(-2)[2],-1.2)
assert.equal(raised.world.solids.find(b=>b.name==='Fire Watch').y,5.4)
for(const {w,routes} of [first,complex,{w:raised.world,routes:raised.routes}]){
  for(const route of routes.filter(r=>r.at(-1).length===3)){
    let p=stand(w,...route[0])
    for(const [x,z,y] of route.slice(1)){
      p=move(w,p,x-p.x,z-p.z)
      assert.ok(Math.hypot(x-p.x,z-p.z,y-p.y)<1e-5,'manual movement missed a waypoint')
    }
  }
  const parts=geometry(w)
  const steps=parts.find(p=>p.name.endsWith(w===complex.w?'Herald Stairs':'Salt Steps'))
  const tops=steps.positions.filter((_,i)=>i%3===1&&steps.normals[i]>.99)
  assert.ok(new Set(tops).size>=20)
  assert.ok(parts.every(p=>p.positions.every(Number.isFinite)))
  assert.ok(parts.some(p=>p.name==='Water'))
}
for(const [edit,reason] of [
  [p=>p.levels.market=.8,/1.6 m minimum headroom/],
  [p=>p.levels.beacon=14,/Watch Steps is too steep/],
  [p=>p.levels.waterline=0,/Water must be below/],
  [p=>p.floors[1].name='Ferry Quay',/unique/],
  [p=>p.floors[0].y='typo',/Unknown level/],
  [p=>p.solids[0].X=5,/outside Copper Span/],
  [p=>p.spots[1][3]='Wrong',/Unknown floor/],
  [p=>p.lights[2].height=3.1,/Lamp on Lock Road/],
  [p=>p.solids.push({kind:'house',x:-10,z:7,X:-8,Z:9,on:'Salt Steps',height:4}),/flat foundation/],
  [p=>p.routes=[],/passable route/],
  [p=>p.routes[1][4][2]='Lock Road',/expected height/],
  [p=>p.floors[6].z+=.2,/outside Cart Ramp/]
]) assert.throws(()=>evaluate(edit),reason)
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'cairnfall-'))
try {
  execFileSync(process.execPath,['scripts/blockout.mjs',source,tmp],{cwd:root})
  const result=load(path.join(tmp,'world.json'))
  assert.deepEqual(result.w,first.w)
  assert.deepEqual(result.routes,first.routes)
  assert.deepEqual(read(path.join(tmp,'plan.json')),plan)
  assert.deepEqual(read(path.join(tmp,'elevation-report.json')),first.report)
  assert.doesNotMatch(fs.readFileSync(path.join(tmp,'index.html'),'utf8'),/\p{Script=Han}/u)
} finally {
  fs.rmSync(tmp,{recursive:true,force:true})
}
console.log('PASS Highwater and Cairnfall edits, movement, stairs, layer selection, invalid plans and exported data')
