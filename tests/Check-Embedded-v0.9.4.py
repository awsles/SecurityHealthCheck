from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; results=[]; failures=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);
 for w in [320,390,768,1440]:
  c=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce');page=c.new_page(); errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  try:
   page.set_content((root/'SecurityHealthCheck-Preview.html').read_text(),wait_until='load');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   for dest,title in [('privacy.html','Privacy Notice'),('terms.html','Website Terms of Use'),('accessibility.html','Accessibility Statement')]:
    page.locator(f'footer a[href="{dest}"]').click();assert page.locator('#preview-page[open] h1').inner_text()==title; assert page.locator('#preview-page').evaluate('(el)=>el.scrollWidth<=el.clientWidth+1'),dest;page.locator('#close-preview-page').click()
   page.locator('footer a[href="contact.html"]').click(); assert page.locator('#preview-page .privacy-inline a').count()==1
   page.locator('#preview-page [data-field=name]').fill('Test Person');page.locator('#preview-page [data-field=company]').fill('Example');page.locator('#preview-page [data-field=email]').fill('test@example.com');page.locator('#preview-page [data-enquiry-form] button[type=submit]').click();assert 'Test Person' in page.locator('[data-enquiry-message]').input_value();assert page.locator('[data-enquiry-mail]').get_attribute('href').startswith('mailto:enquiries@securityhealthcheck.org?');page.locator('#close-preview-page').click(); assert not errs,errs
   results.append(f'{w}px: Embedded main preview, three legal popups, responsive widths, enquiry notice and draft passed.')
  except Exception as e:failures.append(f'{w}px main: {e}')
  # Block real requests; test both the no-load default and actual src assignment.
  h=c.new_page(); requested=[];h.route('**/*',lambda r:(requested.append(r.request.url),r.abort()))
  try:
   h.set_content((root/'MomentsInHistory.html').read_text(),wait_until='load');assert h.locator('img[src]').count()==0; assert not requested;assert h.locator('#history-load').is_visible(); assert h.evaluate('document.documentElement.scrollWidth<=innerWidth+1');h.locator('#history-load').click();assert h.locator('img[src]').count()==15;assert h.locator('#history-load').inner_text()=='Hide external images';h.locator('#history-load').click();assert h.locator('img[src]').count()==0;assert h.locator('#history-load').inner_text()=='Load external images';assert h.locator('.history-item').count()==15
   results.append(f'{w}px: Embedded history page, default no image src or network requests, opt-in assigns 15 URLs, hide removes src; responsive layout passed. Remote delivery not tested.')
  except Exception as e:failures.append(f'{w}px history: {e}')
  c.close()
 b.close()
with (root/'tests/v0.9.4-Checks.txt').open('a') as f:f.write('\nEmbedded regression tests:\n'+'\n'.join(results+failures)+'\n')
print('\n'.join(results+failures))
