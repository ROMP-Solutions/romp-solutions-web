import sys
from rembg import remove, new_session
from PIL import Image
S = sys.argv[1]
sess = new_session('isnet-general-use')
for n in ['antonin', 'simon']:
    im = Image.open(f'{S}/out/{n}-enh.png').convert('RGB')
    remove(im, session=sess, post_process_mask=True).save(f'{S}/out/{n}-enh-cut.png')
print('ok')
