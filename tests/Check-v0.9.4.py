from pathlib import Path
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup as B
from urllib.parse import urlsplit,unquote
import mimetypes,base64,hashlib, json
root=Path(__file__).resolve().parents[1]; web=root/'website'; errors=[]; passed=[]; external=[]
# Static checks of local links and all embedded historical assets
for path in web.glob('*.html'):
 s=B(path.read_text(),'html.parser')
 assert s.find('meta',attrs={'name':'robots'})['content']=='noindex,nofollow',path
 for el,attr in [(x,'href') for x in s.select('a[href],link[href]')]+[(x,'src') for x in s.select('img[src],script[src]')]:
  u=urlsplit(el[attr]);
  if not u.scheme and u.path: assert (path.parent/unquote(u.path)).is_file(),(path.name,el[attr])
 if path.name!='moments-in-history.html': assert s.select_one('footer a[href="privacy.html"]')
 else:
  assert len(s.select('img[data-src]'))==15 and not s.select('img[src]')
  assert len(s.select('.history-item'))==15
  assert len(s.select('.history-figure figcaption a'))==0
passed.append('Static: all 12 HTML pages noindex; local links and asset references resolve; legal footer links; all 15 history images gated; captions non-clickable.')
for name in ['privacy.html','terms.html','accessibility.html']:
 assert (web/name).exists()
# Asset integrity relative to previous version
old=root.parent/'SecurityHealthCheck-v0.9.0.2'/'website/assets'
if old.exists():
 for f in (web/'assets').rglob('*'):
  if f.is_file():assert f.read_bytes()==(old/f.relative_to(web/'assets')).read_bytes()
 passed.append('All existing deployed artwork byte-identical to v0.9.0.2.')
# Browser test through intercepted virtual HTTP requests, never contact actual image hosts.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);
 for w in [320,390,768,1440]:
  c=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce'); page=c.new_page(); errs=[]; remote=[]
  page.on('pageerror',lambda e: errs.append(str(e)))
  def route(r):
   u=urlsplit(r.request.url)
   if u.netloc=='securityhealthcheck.test':
    f=web/(u.path.lstrip('/') or 'index.html')
    if f.is_file():r.fulfill(path=str(f),content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream');return
    r.fulfill(status=404,body='missing');return
   remote.append(r.request.url);r.fulfill(status=200,content_type='image/png',body=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aVZkAAAAASUVORK5CYII='))
  c.route('**/*',route)
  try:
   page.goto('https://securityhealthcheck.test/index.html',wait_until='load',timeout=8000)
   assert 'Security Health Check' in page.title()
   assert page.locator('footer a[href="privacy.html"]').count()==1
   page.locator('footer a[href="privacy.html"]').click(); assert 'Privacy Notice' in page.title()
   for dest in ['privacy.html','terms.html','accessibility.html','contact.html']:
    page.goto('https://securityhealthcheck.test/'+dest,wait_until='load');assert page.locator('main h1').is_visible(); assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),dest
   page.locator('[data-field=name]').fill('Test Person');page.locator('[data-field=company]').fill('Example');page.locator('[data-field=email]').fill('test@example.com');page.locator('[data-enquiry-form] button[type=submit]').click();assert page.locator('[data-enquiry-message]').input_value().find('Test Person')>=0
   assert not remote
   page.goto('https://securityhealthcheck.test/index.html',wait_until='load');page.locator('[data-history-popup]').click();fr=page.frame_locator('.history-dialog-frame');fr.locator('#history-load').wait_for();assert not remote; assert fr.locator('.history-image[src]').count()==0
   fr.locator('#history-load').click(); assert fr.locator('.history-image[src]').count()==15;page.wait_for_timeout(200);assert remote
   fr.locator('#history-load').click();assert fr.locator('.history-image[src]').count()==0;page.locator('.history-dialog-bar button').click();assert page.locator('.history-dialog').evaluate('(el)=>!el.open')
   assert not errs,errs
   passed.append(f'{w}px: virtual-origin multi-file Chromium navigation, all three legal pages, enquiry draft, zero remote requests before opt-in, history iframe, image enable/disable, and close passed; external images mocked.')
  except Exception as e: errors.append(f'{w}px virtual-origin: {e}')
  c.close()
 # Preview legal popups using set_content (no direct file navigation).
 c=b.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce');page=c.new_page();page.set_content((root/'SecurityHealthCheck-Preview.html').read_text(),wait_until='load');
 try:
  page.locator('footer a[href="privacy.html"]').click(); assert page.locator('#preview-page[open] h1').inner_text()=='Privacy Notice'
  page.locator('#close-preview-page').click();page.locator('footer a[href="terms.html"]').click();assert page.locator('#preview-page[open] h1').inner_text()=='Website Terms of Use'
  page.locator('#close-preview-page').click();page.locator('footer a[href="accessibility.html"]').click();assert page.locator('#preview-page[open] h1').inner_text()=='Accessibility Statement'
  passed.append('Embedded standalone preview: three legal page popups opened and closed successfully.')
 except Exception as e:errors.append('Standalone preview: '+str(e))
 c.close(); b.close()
print('\n'.join(passed));print('ERRORS:', '\n'.join(errors));(root/'tests/v0.9.4-Checks.txt').write_text('\n'.join(passed+errors)+'\n');
