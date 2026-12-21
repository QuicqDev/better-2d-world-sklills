extends SceneTree

func _initialize():
    call_deferred("replay")

func replay():
    var scene = load("res://preview.tscn").instantiate()
    root.add_child(scene)
    var routes = JSON.parse_string(FileAccess.get_file_as_string("res://routes.json"))
    var passed = 0
    var blocked = 0
    for route in routes:
        var start = route[0]
        scene.point = Vector3(start[0], start[2], start[1])
        for i in range(1,route.size()):
            var p = route[i]
            var target = Vector3(p[0],p[2],p[1])
            var delta = target - scene.point
            var distance = Vector2(delta.x, delta.z)
            var n = ceili(distance.length() / .05)
            for j in n:
                scene.walk(distance/n)
            var stopped = Vector2(scene.point.x-target.x,scene.point.z-target.z).length() > .02
            if (p.size()==4 and not stopped) or (p.size()==3 and scene.point.distance_to(target) > .02):
                print("FAIL ", scene.point, " expected ", p)
                quit(1)
                return
            if p.size()==4: blocked+=1
            else: passed+=1
    print("PASS ",scene.world.name," walked ",passed," blocked ",blocked)
    quit()
