/* WebHill Local SEO Toolkit: opt-in analytics. No tool input values are collected. */
(() => {
  'use strict';
  const ID = 'G-337TSDMJ1E', KEY = 'webhill-toolkit-analytics-consent-v1', BASE = 'https://webhill-canada.github.io/local-seo-toolkit/';
  const pages = {'':'directory','index.html':'directory','local-business-schema-generator.html':'local_business_schema','seo-meta-preview.html':'meta_preview','robots-txt-generator.html':'robots_txt','google-review-link-generator.html':'google_review_link','faq-schema-generator.html':'faq_schema','xml-sitemap-generator.html':'xml_sitemap','utm-campaign-url-builder.html':'utm_builder','local-seo-audit-calculator.html':'local_seo_audit','redirect-generator.html':'redirect_generator'};
  const filename = location.pathname.split('/').pop(), tool = pages[filename] || 'directory';
  const page = BASE + (tool === 'directory' ? '' : filename);
  const cleanReferrer = (() => { try { const u = new URL(document.referrer); const file = u.pathname.split('/').pop(); return u.origin === new URL(BASE).origin && u.pathname.startsWith(new URL(BASE).pathname) && Object.hasOwn(pages,file) ? BASE + (pages[file] === 'directory' ? '' : file) : u.origin + '/'; } catch { return ''; } })();
  let choice = null, active = false, auditSent = false;
  try { choice = localStorage.getItem(KEY); } catch {}
  if (choice !== 'yes' && choice !== 'no') choice = null;
  window['ga-disable-' + ID] = choice !== 'yes';
  const event = (name, extra = {}) => { if (active && choice === 'yes') window.gtag('event',name,{send_to:ID,tool_name:tool,page_location:page,page_referrer:cleanReferrer,...extra}); };
  function start() {
    if (active || choice !== 'yes') return;
    active = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',ID,{send_page_view:false,page_location:page,page_referrer:cleanReferrer,page_title:document.title,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_prefix:'whseo',cookie_path:'/local-seo-toolkit/'});
    event('page_view');
    if(tool !== 'directory') event('tool_open');
    const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(script);
  }
  const footer = document.querySelector('footer') || document.body;
  const preferences = document.createElement('div'); preferences.className='wh-analytics-prefs';
  const settings = document.createElement('button'); settings.type='button'; settings.textContent='Analytics preferences'; settings.className='wh-analytics-settings'; settings.setAttribute('aria-controls','wh-analytics-banner'); settings.setAttribute('aria-expanded','false');
  preferences.append(settings);footer.append(preferences);
  const banner = document.createElement('section'); banner.id='wh-analytics-banner';banner.className='wh-analytics-banner'; banner.setAttribute('aria-label','Optional analytics preferences');banner.hidden=true;
  banner.innerHTML='<div class="wh-consent-text"><strong>Help us improve these free tools</strong><p>With your permission, Google Analytics measures page visits and tool interactions using cookies. Our custom events do not include the information you enter into the tools. All tools work without analytics. Change your choice anytime using Analytics preferences. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a>.</p><p class="wh-current-choice" aria-live="polite"></p></div><div class="wh-consent-actions"><button type="button" class="wh-choice" data-choice="no">Reject analytics</button><button type="button" class="wh-choice" data-choice="yes">Allow analytics</button></div>';
  document.body.append(banner);
  const show = () => {banner.hidden=false;settings.setAttribute('aria-expanded','true');banner.querySelector('.wh-current-choice').textContent=choice===null?'':choice==='yes'?'Current choice: analytics allowed.':'Current choice: analytics rejected.';};
  const hide = () => {banner.hidden=true;settings.setAttribute('aria-expanded','false');};
  settings.addEventListener('click',()=>{if(banner.hidden){show();banner.querySelector('button').focus();}else hide();});
  function setChoice(next) {
    const wasActive=active;
    choice=next; try{localStorage.setItem(KEY,next);}catch{}
    if(next==='yes')start();
    else {
      window['ga-disable-'+ID]=true;active=false;
      // Expire only this toolkit's prefixed analytics cookies, not other sites' cookies.
      for(const part of document.cookie.split(';')){const n=part.split('=')[0].trim();if(/^_?whseo_/.test(n)){for(const path of ['/local-seo-toolkit/','/']){document.cookie=n+'=; Max-Age=0; path='+path+'; SameSite=Lax';document.cookie=n+'=; Max-Age=0; path='+path+'; domain='+location.hostname+'; SameSite=Lax';}}}
      // Disable the tag before any further event; a reload unloads the already-loaded library.
      if(wasActive){try{if(localStorage.getItem(KEY)==='no'){location.reload();return;}}catch{}}
    }
    hide();settings.focus({preventScroll:true});
  }
  banner.addEventListener('click',e=>{const b=e.target.closest('button[data-choice]');if(b)setChoice(b.dataset.choice);});
  window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue!==choice){if(e.newValue==='yes'){choice='yes';hide();start();}else{window['ga-disable-'+ID]=true;active=false;choice='no';hide();}}});
  if(choice===null)show();else if(choice==='yes')start();
  const generateEvents={google_review_link:'generate_review_link',robots_txt:'generate_robots',xml_sitemap:'generate_sitemap',utm_builder:'generate_utm_url'};
  const outputExists=()=>Boolean(document.getElementById('output')?.value?.trim());
  document.addEventListener('click',e=>{
    if(!active||!e.isTrusted)return;
    const a=e.target.closest('a[href]');
    if(a){try{const u=new URL(a.href);if(u.protocol==='https:'&&['webhill.ca','www.webhill.ca'].includes(u.hostname))event('webhill_referral');}catch{} }
    const b=e.target.closest('button');if(!b||b.disabled)return;
    const id=b.id;
    if(id==='generate'&&generateEvents[tool])queueMicrotask(()=>{if(outputExists())event(generateEvents[tool]);});
    if(['copy','copyhtml','copy-html','copy-title','copy-desc','copy-sms','copy-email'].includes(id))event('copy_code',{action_id:id});
    if(['download','png','svg','csv'].includes(id))event('download_resource',{action_id:id});
    if(tool==='local_seo_audit'&&id==='print')event('print_report');
    if(tool==='local_seo_audit'&&id==='reset')auditSent=false;
  });
  document.addEventListener('submit',e=>{if(active&&e.isTrusted&&tool==='local_business_schema'&&e.target.id==='form')queueMicrotask(()=>{if(outputExists())event('generate_schema');});});
  document.addEventListener('change',e=>{if(!active||!e.isTrusted||tool!=='local_seo_audit'||!/^q\d+$/.test(e.target.id))return;const all=[...document.querySelectorAll('#questions select')];if(all.length&&all.every(s=>s.value!=='unknown')){if(!auditSent){event('audit_completed');auditSent=true;}}else auditSent=false;});
})();
