"""Build original studio products, using CPU Cycles only."""
import bpy as b, math, os
from mathutils import Vector
from math import pi,cos,sin
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=32
s.cycles.use_denoising=False
s.render.resolution_percentage=100
s.render.resolution_x=1400
s.render.resolution_y=1050
s.render.film_transparent=True
s.world.color=(.16,.16,.16)
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
def mat(name,c,m=0,r=.35):
 a=b.data.materials.new(name)
 a.use_nodes=True
 p=a.node_tree.nodes.get("Principled BSDF").inputs
 p['Base Color'].default_value=(*c,1)
 p['Metallic'].default_value=m
 p['Roughness'].default_value=r
 return a
ink=mat('Ink',(.007,.006,.005),.45,.21)
rim=mat('Anodized',(.08,.075,.074),.9,.32)
gold=mat('Champagne',(.83,.45,.13),.92,.18)
paper=mat('Porcelain',(.95,.88,.72),.1)
amber=mat('Amber',(.26,.058,.004),.65,.135)
orange=mat('Flame',(1,.083,.003),.16,.29)
def piece(pos,size,material,bevel=0,shape='box',front=False):
 if shape=='box':
  b.ops.mesh.primitive_cube_add(location=pos)
 else:
  b.ops.mesh.primitive_cylinder_add(vertices=64 if shape=='ring' else 10,radius=1,depth=2,location=pos)
 o=b.context.object
 o.scale=Vector(size)/2
 b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if front:o.rotation_euler.x=pi/2
 o.data.materials.append(material)
 if bevel:
  mod=o.modifiers.new('Edge','BEVEL')
  mod.width=bevel
  mod.segments=5
  o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def label(t,pos,size,material,serif=False):
 b.ops.object.text_add(location=pos,rotation=(pi/2,0,0))
 o=b.context.object
 o.data.body=t
 o.data.align_x='CENTER'
 o.data.align_y='CENTER'
 o.data.size=size
 if serif and os.path.isfile('/usr/share/fonts/truetype/liberation2/LiberationSerif-Regular.ttf'):
  o.data.font=b.data.fonts.load('/usr/share/fonts/truetype/liberation2/LiberationSerif-Regular.ttf')
 o.data.materials.append(material)
 b.ops.object.convert(target='MESH')
def reset():
 b.ops.object.select_all(action='SELECT')
 b.ops.object.delete()
def shoot(name,eye,scale):
 b.ops.object.camera_add(location=eye)
 s.camera=b.context.object
 s.camera.rotation_euler=(-Vector(eye)).to_track_quat('-Z','Y').to_euler()
 s.camera.data.type='ORTHO'
 s.camera.data.ortho_scale=scale
 for pos,w,h,p,c in [((-3,-4,5),3,6,600,(1,.86,.7)),((4,-1,4),1,6,300,(1,.99,.97)),((-3,2,1),1,6,550,(1,.7,.35)),((2,3,3),2,4,600,(1,.85,.66)),((0,-5,-2),5,.5,90,(1,.9,.7))]:
  b.ops.object.light_add(type='AREA',location=pos)
  a=b.context.object
  a.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
  a.data.shape='RECTANGLE'
  a.data.size=w
  a.data.size_y=h
  a.data.energy=p
  a.data.color=c
 s.render.filepath=os.path.abspath('media/'+name+'.png')
 b.ops.render.render(write_still=True)
reset()
piece((0,0,-.38),(2.23,1.18,2.62),amber,.24)
piece((0,0,-.4),(2.11,1.2,2.45),gold,.16)
piece((0,0,-.4),(2.05,1.22,2.39),ink,.15)
piece((0,-.62,-.38),(1.49,.025,1.42),gold,.01)
piece((0,-.637,-.38),(1.46,.016,1.39),ink,.006)
for txt,z,size in [('A',.045,.38),('A U R E U S',-.32,.235),('N °    0 1',-.62,.112),('E A U   D E   P A R F U M',-.925,.068)]:
 label(txt,(0,-.65,z),size,paper,True)
for z,d,h,m in [(.943,.99,.12,gold),(1.09,.74,.25,gold),(1.18,1.35,.09,gold),(1.51,1.33,.6,ink),(1.805,1.31,.023,gold)]:
 piece((0,0,z),(d,d,h),m,.012,'ring')
for i in range(84):
 a=i*pi/42
 piece((.665*cos(a),.665*sin(a),1.51),(.023,.023,.56),ink,0,'pin')
shoot('aureus',(2.5,-9,1.72),5.3)
reset()
piece((0,0,0),(3.8,1.4,2.34),orange,.28)
piece((0,-.706,0),(3.58,.08,2.115),ink,.036)
piece((0,-.755,0),(3.52,.04,2.055),orange,.019)
for x,z,d,m in [(-.63,0,1.85,rim),(-.63,0,1.78,ink),(.99,.22,.945,ink),(.99,.22,.84,rim),(.99,.22,.74,ink)]:
 piece((x,-.8 if x<0 else -.8+(d-.945)*.55,z),(d,d,.102),m,.025,'ring',True)
# Single mesh of hexagonal grille studs
verts=[];faces=[]
for i in range(-11,12):
 for j in range(-12,13):
  x=(i+.5*(j%2))*.078
  z=j*.068
  if x*x+z*z>.67:continue
  k=len(verts)
  verts.extend([(-.63+x+.028*cos(a*pi/3),-.853,z+.028*sin(a*pi/3)) for a in range(6)])
  faces.append(tuple(range(k,k+6)))
mesh=b.data.meshes.new('Weave')
mesh.from_pydata(verts,[],faces)
obj=b.data.objects.new('Grille',mesh)
b.context.collection.objects.link(obj)
mesh.materials.append(mat('Steel',(.1,.097,.09),.38,.45))
piece((.99,-.98,.47),(.037,.03,.145),paper,.01)
for i in range(17):
 a=pi*i/16
 piece((.99+.58*cos(a),-.787,.22+.58*sin(a)),(.025,.03,.025),ink)
label('V E L O C I T Y',(.99,-.79,-.57),.138,ink)
label('V  /  0 1      S T E R E O',(.99,-.79,-.78),.061,ink)
for i in range(4):
 piece((-.99+.36*i,0,1.19),(.23,.23,.109),ink,.02,'ring')
for i in [-1,1]:piece((1.3*i,0,-1.177),(.6,.63,.12),ink,.05)
b.ops.export_scene.gltf(filepath=os.path.abspath('public/velocity.glb'),export_format='GLB',export_apply=True)
shoot('velocity',(4,-9,3.2),5.55)
