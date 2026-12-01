import bpy, math
from mathutils import Vector
from pathlib import Path
p=Path(__file__).resolve().parent
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def material(name,color):
 m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF'); bs.inputs['Base Color'].default_value=(*color,1); bs.inputs['Roughness'].default_value=.5
 return m
red=material('Terracotta preview',(.43,.055,.035)); gray=material('Warm gray preview',(.48,.49,.43)); ground=material('Background',(.87,.85,.79))
def imp(file,loc,mat,angle=0):
 bpy.ops.wm.stl_import(filepath=str(p/file)); o=bpy.context.object
 o.scale=(.001,)*3; o.location=tuple(a*.001 for a in loc); o.rotation_euler[2]=angle
 o.data.materials.append(mat)
 for poly in o.data.polygons:
  poly.use_smooth=(abs(poly.normal.z)<.999) if file.startswith('jiaobei') else False
 return o
imp('tray_210x210x35mm.stl',(45,10,0),gray)
imp('jiaobei_single_80mm.stl',(-108,-36,0),red,math.pi/2)
imp('jiaobei_single_80mm.stl',(-108,51,0),red,math.pi/2)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0005)); bpy.context.object.data.materials.append(ground)
bpy.ops.object.camera_add(location=(.32,-.43,.45)); camera=bpy.context.object
camera.rotation_euler=(Vector((-.015,.005,.005))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO'; camera.data.ortho_scale=.43; bpy.context.scene.camera=camera
for loc,power,size in [((-.25,-.15,.5),18,.35),((.2,.25,.35),10,.25)]:
 bpy.ops.object.light_add(type='AREA',location=loc); o=bpy.context.object; o.data.energy=power; o.data.shape='DISK'; o.data.size=size
 o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler()
s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=48; s.cycles.use_denoising=False
s.world.color=(.65,.65,.65); s.render.resolution_x=1600; s.render.resolution_y=1050; s.render.resolution_percentage=100
s.view_settings.view_transform='AgX'; s.render.image_settings.file_format='PNG'; s.render.filepath=str(p/'model_render.png')
bpy.ops.render.render(write_still=True)
