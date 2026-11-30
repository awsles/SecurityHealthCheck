from pathlib import Path
from urllib.parse import urlsplit
from bs4 import BeautifulSoup as B
from playwright.sync_api import sync_playwright
import json,base64
root=Path(__file__).resolve().parents[1]; web=root/'website'; results=[]
reg=json.loads((root/'design/HistoryImageSources.json').read_text()); url=reg[1]['image_url']
for p in [web/'index.html',root/'SecurityHealthCheck-Preview.html']:
 s=B(p.read_text(),'html.parser');assert 'Historical stories are available without external images' not in s.get_text();assert 'accounts@supplier.example' in s.select_one('.scenario-email').get_text();assert 'accounts@northstar-suppliers.example' not in p.read_text()
for p in [web/'moments-in-history.html',root/'MomentsInHistory.html']:
 s=B(p.read_text(),'html.parser');assert len(s.select('img[data-src]'))==15 and not s.select('img[src]'); assert s.select_one('#history-load').get_text()=='Show External Images';assert not s.select_one('#history-load').has_attr('aria-pressed'); bank=s.select('.history-item')[1];assert bank.img['data-src']==url;assert bank.figure.a['href']==reg[1]['source_page'];assert len(bank.select('figcaption a'))==2;assert 'Fair use' in bank.figcaption.get_text(); assert 'https://upload.wikimedia.org' in s.select_one('meta[http-equiv="Content-Security-Policy"]')['content'];assert 'upload.wikimedia.org' in s.select_one('.history-privacy details').get_text();assert 'sothebys-com.brightspotcdn.com' not in p.read_text()
for p in [web/'privacy.html',root/'SecurityHealthCheck-Preview.html']:
 assert 'Hide external images' not in p.read_text() and 'Show External Images' in p.read_text()
results.append('PASS: source and preview email/note, privacy wording, 15 gated image URLs, exact Banksy URL, credit links, original click destination, CSP and provider list.')
# Simulated image responses only; the actual remote providers are not accessed.
pixel=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X2E0AAAAASUVORK5CYII=')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for w in [320,390,768,1440]:
  c=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce');h=c.new_page();requested=[];errs=[]
  h.on('pageerror',lambda e:errs.append(str(e)))
  def route(r):
   requested.append(r.request.url);r.fulfill(status=200,content_type='image/png',body=pixel)
  h.route('**/*',route)
  h.set_content((root/'MomentsInHistory.html').read_text(),wait_until='load');assert not requested;assert h.locator('img[src]').count()==0;assert h.locator('#history-load').is_visible();assert h.evaluate('document.documentElement.scrollWidth<=innerWidth+1');h.locator('#history-load').click();assert h.locator('img[src]').count()==15;assert not h.locator('#history-load').is_visible();assert not h.locator('#history-privacy-status').is_visible();assert h.locator('.history-item').count()==15;assert h.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert h.locator('.history-item').nth(1).locator('img').get_attribute('src')==url;assert not errs,errs
  h.set_content((root/'MomentsInHistory.html').read_text(),wait_until='load');assert h.locator('img[src]').count()==0;assert h.locator('#history-load').is_visible()
  c.close();results.append(f'PASS: {w}px embedded history: no pre-click requests; 15 src assigned; button/status hidden; no overflow; new page resets.')
 b.close()
print('\n'.join(results));(root/'tests/v0.9.4.2-Checks.txt').write_text('\n'.join(results)+'\nRemote image delivery and direct multi-file navigation not verified.\n')
