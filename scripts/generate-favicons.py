from PIL import Image
from pathlib import Path
import sys
image=Image.open(Path(sys.argv[1])).convert("RGBA")
bbox=image.getchannel("A").getbbox()
if bbox: image=image.crop(bbox)
w,h=image.size
side=min(w,h)
image=image.crop(((w-side)//2,(h-side)//2,(w-side)//2+side,(h-side)//2+side))
for size,name in [(48,"favicon-48.png"),(96,"favicon-96.png"),(144,"favicon-144.png"),(180,"apple-touch-icon.png")]:
 image.resize((size,size),Image.Resampling.LANCZOS).save(name,format="PNG",optimize=True)
image.resize((48,48),Image.Resampling.LANCZOS).save("favicon.ico",format="ICO",sizes=[(16,16),(32,32),(48,48)])
