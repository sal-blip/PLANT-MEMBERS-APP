"""Render first-party social previews from the app's approved metadata and brand mark."""
from pathlib import Path
import json,base64,hashlib,html,os
from playwright.sync_api import sync_playwright
os.chdir(Path(__file__).resolve().parent)
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv("CHROMIUM","/usr/bin/chromium"),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1200,'height':630})
 for name,site,o in [('club','HousePlant Club','https://app.houseplantclub.com'),('drop','Free Plant Drop','https://app.freeplantdrop.com')]:
  meta=Path(name,'src/lib/sharePages.json')
  pages=json.loads(meta.read_text())
  logo=base64.b64encode(Path(name,'public/houseplant-gradient.svg').read_bytes()).decode()
  packs=[{}]
  for route,(title,desc,img) in pages.items():
   guide=route.startswith('/guides/')
   heading=title.removesuffix(' | '+site)
   if name=='drop' and route=='/':heading='Free Houseplant Giveaways'
   label=site+('  /  Plant Care Library' if guide else '')
   dark=(name=='drop' or route in ['/plant-drop','/founders','/membership'])
   page.set_content('''<!doctype html><meta charset="utf-8"><style>
   *{box-sizing:border-box}body{margin:0;background:#faf9e8;color:#103d28;font-family:Arial,sans-serif}
   main{display:grid;grid-template-columns:274px 1fr;gap:56px;height:612px;align-items:center;padding:0 68px}
   img{width:274px} b{font:bold 30px Georgia,serif;color:#276532;letter-spacing:-.5px}
   h1{font:bold 72px/1.04 Georgia,serif;letter-spacing:-2.6px;margin:26px 0 24px;text-wrap:balance}
   p{font:29px/1.32 Arial,sans-serif;margin:0;text-wrap:pretty}
   aside{height:18px;background:linear-gradient(to right,#28783c 0 72%,#f9b91b 72%)}
   '''+('body{background:#153e2c;color:#fff9df} b{color:#ffdc55}img{padding:22px;background:#fff9df;border-radius:60px}' if dark else '')+
   '</style><main><img src="data:image/svg+xml;base64,'+logo+'"><div><b>'+html.escape(label)+'</b><h1>'+html.escape(heading)+'</h1><p>'+html.escape(desc)+'</p></div></main><aside></aside>')
   assert page.evaluate('''async()=>{await document.images[0].decode();let box=document.querySelector('div'),h=document.querySelector('h1');for(let n=72;n>=48 && box.offsetHeight>510;n-=2)h.style.fontSize=n+'px';return box.offsetHeight<=530 && document.body.scrollWidth<=1200 && document.body.scrollHeight<=630}'''),route
   data=page.screenshot(type="jpeg",quality=91)
   path='social/'+(route.strip('/').replace('/','-') or 'home')+'-'+hashlib.sha256(data).hexdigest()[:12]+'.jpg'
   if len(json.dumps(packs[-1]))+len(data)*1.4>415000:packs.append({})
   packs[-1][path]=base64.b64encode(data).decode()
   pages[route][2]=o+'/'+path
   if route in ['/founders','/guides/amaryllis-gift-kit','/winners']:Path(path.split('/')[1].split('-')[0]+'.jpg').write_bytes(data)
  Path(name,"scripts").mkdir(exist_ok=True)
  for i,pack in enumerate(packs):Path(name,'scripts/social-'+str(i)+'.json').write_text(json.dumps(pack)+'\n')
  meta.write_text(json.dumps(pages,ensure_ascii=False,indent=2)+'\n')
  print(name,len(pages),len(packs))
