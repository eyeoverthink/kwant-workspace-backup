import bpy
pictures=[im for im in bpy.data.images if im.source=='FILE']
assert len(pictures)==10
for im in pictures:
 assert im.packed_file and im.size[:]==(768,768)
 assert sum(im.pixels[4*(768*384+384):4*(768*384+384)+4])>0
print('PACKED_IMAGES_READABLE',len(pictures))
print('SCENE',bpy.context.scene.name)

