"""Parametric jiaobei prototype and tray. All dimensions are millimetres.
Requires Python, numpy, cadquery; matplotlib only for the preview.
Run: python generate_models.py
"""
from pathlib import Path
import json, struct
import numpy as np
import cadquery as cq

OUT = Path(__file__).resolve().parent
LENGTH, WIDTH, HEIGHT = 80.0, 40.0, 20.0
TRAY_SIZE, TRAY_HEIGHT, WALL, FLOOR = 210.0, 35.0, 3.0, 3.0

def block_mesh(n=240, m=96):
    # A bent half-ellipsoid: continuous crescent footprint, flat z=0 face,
    # smooth domed opposite face and rounded ends. No internal cavities.
    phi = np.linspace(-np.pi/2, np.pi/2, n+1)
    theta = np.linspace(0, np.pi, m+1)
    vertices = [[-LENGTH/2, 20, 0]]
    rings = []
    for p in phi[1:-1]:
        u, r = np.sin(p), np.cos(p)
        ring = []
        for t in theta:
            ring.append(len(vertices))
            vertices.append([LENGTH/2*u, 20*u*u + 17*r*np.cos(t), HEIGHT*r*np.sin(t)])
        rings.append(ring)
    end = len(vertices)
    vertices.append([LENGTH/2, 20, 0])
    faces = []
    for j in range(m):
        faces.append([0, rings[0][j+1], rings[0][j]])
    faces.append([0, rings[0][0], rings[0][-1]])
    for a, b in zip(rings[:-1], rings[1:]):
        for j in range(m):
            faces.extend([[a[j], a[j+1], b[j+1]], [a[j], b[j+1], b[j]]])
        faces.extend([[a[0], b[0], b[-1]], [a[0], b[-1], a[-1]]])
    for j in range(m):
        faces.append([rings[-1][j], rings[-1][j+1], end])
    faces.append([rings[-1][-1], rings[-1][0], end])
    v, f = np.array(vertices, dtype=float), np.array(faces, dtype=np.int32)
    v[:,1] = (v[:,1] - v[:,1].min()) / np.ptp(v[:,1]) * WIDTH - WIDTH/2
    v[np.abs(v[:,2]) < 1e-10,2] = 0
    if signed_volume(v,f) < 0:
        f = f[:,::-1]
    return v,f

def signed_volume(v,f):
    t=v[f]
    return np.einsum('ij,ij->i',t[:,0],np.cross(t[:,1],t[:,2])).sum()/6

def save_stl(path,v,f):
    t=v[f]
    normal=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])
    normal/=np.linalg.norm(normal,axis=1)[:,None]
    with open(path,'wb') as fp:
        fp.write(b'Jiaobei prototype; units mm; flat face down'.ljust(80,b' '))
        fp.write(struct.pack('<I',len(f)))
        for nn,tt in zip(normal,t):
            fp.write(struct.pack('<12fH',*nn,*tt.flatten(),0))

def load_stl(path):
    with open(path,'rb') as fp:
        fp.read(80); count=struct.unpack('<I',fp.read(4))[0]
        data=np.frombuffer(fp.read(),dtype=np.dtype([('n','<f4',(3,)),('v','<f4',(3,3)),('a','<u2')]),count=count)
    # CAD tessellators may emit repeated vertices with float rounding.
    pts=np.round(data['v'].reshape(-1,3).astype(float),5)
    v,inv=np.unique(pts,axis=0,return_inverse=True)
    return v,inv.reshape(-1,3)

def validate(path,expected_components):
    v,f=load_stl(path)
    t=v[f]
    area2=np.linalg.norm(np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]),axis=1)
    edges=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]])
    undirected=np.sort(edges,axis=1)
    unique, inv, counts=np.unique(undirected,axis=0,return_inverse=True,return_counts=True)
    balance=np.bincount(inv,weights=np.where(edges[:,0]<edges[:,1],1,-1))
    parent=np.arange(len(v))
    def root(a):
        while parent[a]!=a:
            parent[a]=parent[parent[a]]; a=parent[a]
        return a
    for a,b in unique:
        aa,bb=root(a),root(b)
        if aa!=bb: parent[aa]=bb
    roots=np.array([root(i) for i in range(len(v))])
    groups=np.unique(roots)
    vols=[float(signed_volume(v,f[roots[f[:,0]]==g])) for g in groups]
    result={
      'file':path.name,'units':'mm','dimensions_mm':np.round(np.ptp(v,axis=0),4).tolist(),
      'minimum_z_mm':float(v[:,2].min()),'triangles':len(f),'connected_solids':len(groups),
      'watertight_edges':bool(np.all(counts==2)),
      'consistent_winding':bool(np.all(balance==0)),
      'degenerate_triangles':int(np.sum(area2<1e-8)),
      'euler_characteristic':int(len(v)-len(unique)+len(f)),
      'solid_volumes_cm3':[round(x/1000,4) for x in vols]
    }
    assert result['watertight_edges'] and result['consistent_winding'],result
    assert result['degenerate_triangles']==0 and len(groups)==expected_components,result
    assert result['euler_characteristic']==2*expected_components,result
    assert min(vols)>0 and result['minimum_z_mm']==0,result
    return result

def tray():
    outer=cq.Workplane('XY').rect(TRAY_SIZE,TRAY_SIZE).extrude(TRAY_HEIGHT).edges('|Z').fillet(15)
    cavity=(cq.Workplane('XY').workplane(offset=FLOOR)
        .rect(TRAY_SIZE-2*WALL,TRAY_SIZE-2*WALL).extrude(TRAY_HEIGHT)
        .edges('|Z').fillet(12))
    result=outer.cut(cavity).edges('>Z').fillet(0.8).edges('<Z').fillet(0.6)
    assert result.val().isValid()
    cq.exporters.export(result,str(OUT/'tray_210x210x35mm.stl'),tolerance=0.06,angularTolerance=0.08)
    cq.exporters.export(result,str(OUT/'tray_editable.step'))
    return result

def preview(v,f):
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    from mpl_toolkits.mplot3d.art3d import Poly3DCollection
    fig=plt.figure(figsize=(13,9),facecolor='#f6f4ef')
    fig.suptitle('JIAOBEI + CASTING TRAY',fontsize=23,fontweight='bold',y=0.97)
    def draw(ax,v,f,color):
        mesh=Poly3DCollection(v[f],facecolor=color,edgecolor='none',linewidths=0,rasterized=True)
        # Lighting from actual face normals; this is a geometry render.
        t=v[f]; nn=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]); nn/=np.linalg.norm(nn,axis=1)[:,None]
        light=np.array([-.3,-.5,1]); light/=np.linalg.norm(light)
        from matplotlib.colors import to_rgb
        shade=.45+.55*np.maximum(0,nn@light)
        mesh.set_facecolor(np.clip(np.array(to_rgb(color))[None,:]*shade[:,None],0,1))
        ax.add_collection3d(mesh)
    ax=fig.add_subplot(221,projection='3d')
    # Use a coarser copy of the identical parametric surface for rendering.
    pv,pf=block_mesh(100,40)
    draw(ax,pv,pf,'#b14b3f'); vv=pv.copy(); vv[:,1]+=57; draw(ax,vv,pf,'#b14b3f')
    ax.set(xlim=(-48,48),ylim=(-28,86),zlim=(0,45)); ax.set_box_aspect((96,114,45)); ax.view_init(34,-65); ax.set_axis_off()
    ax.set_title('Two identical blocks | 80 x 40 x 20 mm each',fontsize=11,pad=0)
    ax=fig.add_subplot(222,projection='3d')
    tv,tf=load_stl(OUT/'tray_210x210x35mm.stl')
    draw(ax,tv,tf,'#b5b7ab')
    for off in [-31,31]:
        vv=pv.copy(); vv[:,1]+=off; vv[:,2]+=3; draw(ax,vv,pf,'#b14b3f')
    ax.set(xlim=(-115,115),ylim=(-115,115),zlim=(0,70)); ax.set_box_aspect((230,230,70)); ax.view_init(43,-60); ax.set_axis_off()
    ax.set_title('Tray | 210 x 210 x 35 mm',fontsize=11,pad=0)
    ax=fig.add_subplot(223)
    # Orthographic plan + exact dimension annotations.
    a=f[np.all(v[f,2]==0,axis=1)]
    ax.tripcolor(v[:,0],v[:,1],a,np.zeros(len(v)),shading='flat',cmap=matplotlib.colors.ListedColormap(['#b14b3f']))
    ax.annotate('',xy=(-40,-29),xytext=(40,-29),arrowprops={'arrowstyle':'<->','color':'#333'})
    ax.text(0,-34,'80 mm',ha='center',fontsize=12)
    ax.annotate('',xy=(49,-20),xytext=(49,20),arrowprops={'arrowstyle':'<->','color':'#333'})
    ax.text(53,0,'40 mm',rotation=90,va='center',fontsize=12)
    ax.set_aspect('equal'); ax.set(xlim=(-55,65),ylim=(-43,30)); ax.axis('off'); ax.set_title('Block plan view',fontsize=11)
    ax=fig.add_subplot(224); ax.axis('off')
    ax.text(.04,.95,'PRINT SETUP',fontsize=15,fontweight='bold',va='top')
    ax.text(.04,.79,'Blocks: flat face on bed\nTray: open side up\nNo supports required in these orientations\nUnits: millimetres | import at 100%\nTray bed requirement: at least 220 x 220 mm\nTray wall / floor: 3 mm / 3 mm\n\nPrototype geometry; physical casting untested.\nNot a probability-calibrated replica.',fontsize=11,linespacing=1.6,va='top')
    fig.subplots_adjust(left=.025,right=.975,top=.9,bottom=.04,hspace=.2,wspace=.12)
    fig.savefig(OUT/'preview.png',dpi=170,facecolor=fig.get_facecolor()); plt.close(fig)

def main():
    v,f=block_mesh()
    save_stl(OUT/'jiaobei_single_80mm.stl',v,f)
    a=v.copy(); a[:,1]-=25
    b=v.copy(); b[:,1]+=25
    save_stl(OUT/'jiaobei_pair_80mm.stl',np.vstack([a,b]),np.vstack([f,f+len(v)]))
    tray()
    report=[validate(OUT/'jiaobei_single_80mm.stl',1),validate(OUT/'jiaobei_pair_80mm.stl',2),validate(OUT/'tray_210x210x35mm.stl',1)]
    (OUT/'mesh_validation.json').write_text(json.dumps(report,indent=2))
    preview(v,f)
    print(json.dumps(report,indent=2))

if __name__=='__main__': main()
