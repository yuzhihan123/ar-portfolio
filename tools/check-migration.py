from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import hashlib,json,re
root=Path(__file__).resolve().parents[1]
baseline=json.loads((root/'tools/migration-baseline.json').read_text())
class Page(HTMLParser):
 def __init__(self):super().__init__();self.refs=[];self.classes=[];self.body=False;self.meta={};self.canonical=None
 def handle_starttag(self,t,attrs):
  d=dict(attrs)
  if t=='body':self.body=True
  if self.body and 'class' in d:self.classes.append([t,d['class']])
  for key in ('src','href','poster','data-video'):
   if key in d:self.refs.append(d[key])
  if t=='meta':self.meta[d.get('name',d.get('property'))]=d.get('content')
  if t=='link' and d.get('rel')=='canonical':self.canonical=d['href']
def sha(s):return hashlib.sha256(s.encode()).hexdigest()
for f in root.rglob('*.html'):
 p=Page();p.feed(f.read_text());route=f.relative_to(root).as_posix()
 for url in p.refs:
  if url.startswith(('http:','https:','mailto:','data:','#')):continue
  assert not url.startswith('/'),(route,url)
  target=f.parent/unquote(urlsplit(url).path)
  assert target.exists(),(route,url)
 if route!='404.html':
  expected='https://yuzhihan123.github.io/ar-portfolio/'+route.removesuffix('index.html')
  assert p.canonical==expected and p.meta['og:url']==expected,route
 if route in baseline['detail_classes']:
  # Approved additive evaluation section: keep validating the original DOM baseline.
  original=f.read_text()
  if route=='projects/ar-cocktail/index.html':
   original=re.sub(r'<section class="wrap evaluation" id="critical-evaluation".*?</section>','',original,flags=re.S)
   original=re.sub(r'<dialog class="eval-lightbox".*?</dialog>','',original,flags=re.S)
  core=Page();core.feed(original)
  assert core.classes==baseline['detail_classes'][route],route
for route,digest in baseline['css'].items():
 s=(root/route).read_text();assert sha(re.sub(r'url\([^)]*\)','url(RESOURCE)',s))==digest,route
for route,digest in baseline['media'].items():
 assert hashlib.sha256((root/route).read_bytes()).hexdigest()==digest,route
home=(root/'index.html').read_text();titles=re.findall(r'<span class="project-title">(.*?)</span>',home)
assert titles==['STAGESYNC','AR COCKTAIL','AVM｜APA','PAST PROJECTS','ABOUT ME'],titles
for f in root.rglob('*'):
 if f.suffix in ('.html','.css','.js'):
  s=f.read_text()
  assert not re.search(r'["\x27`(]/(?:assets|fonts|projects|images|avm|about)/',s),f
  assert not re.search(r'https://yuzhihan123.github.io/(?!ar-portfolio/)',s),f
print('PASS: five homepage entries; CSS invariance; detail class sequences; media hashes; relative resource/link targets; canonical and Open Graph URLs.')
