/* Local multilingual visitor summaries and Easy Read. No translation API. */
const SiteAccess=(()=>{
 'use strict';
 const codes=['zh','en','ur','ne','hi'];
 const names={zh:'繁體中文',en:'English',ur:'اردو',ne:'नेपाली',hi:'हिन्दी'};
 const saved=localStorage.getItem('visitorLanguage');
 let language=codes.includes(saved)?saved:(LANG==='en'?'en':'zh');
 let easy=localStorage.getItem('easyRead')==='true';
 let large=localStorage.getItem('largeText')==='true';
 LANG=language==='zh'?'zh':'en';
 const text=key=>ACCESS_MESSAGES[key][codes.indexOf(language)];
 const safe=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const guideLanguage=()=>!['zh','en'].includes(language);
 const simple=()=>easy||guideLanguage();
 const pages={
  home:['home',['aboutText','inclusionText'],[['parents','parents'],['activities','p3-1'],['volunteer','p5-2'],['resources','find-resources']]],
  parents:['parents',['parentRule','groupRule'],[['activities','p3-1'],['homePlay','p6-4'],['contact','p9']]],
  'find-resources':['resources',['resourcesText','needsText'],[['parents','parents'],['education','p4-1'],['homePlay','p6-4'],['youth','p4-3'],['documents','p7']]],
  'p2-1':['about',['aboutText','inclusionText'],[['education','p4-1'],['experiences','p4-2'],['youth','p4-3']]],
  'p2-2':['about',['aboutText','documentsText'],[['documents','p7'],['contact','p9']]],
  'p2-3':['documents',['documentsText'],[['donate','p10'],['documents','p7']]],
  'p2-4':['inclusion',['inclusionText','needsText'],[['education','p4-1'],['resources','find-resources']]],
  'p3-1':['activities',['checkInfo','groupRule'],[['youthEvent','activity-youth'],['kinballEvent','activity-kinball'],['sailingEvent','activity-sailing'],['sparkEvent','activity-spark']]],
  'p3-2':['reviews',['reviewsText'],[['activities','p3-1'],['contact','p9']]],
  'p4-1':['education',['educationText','groupRule','parentRule'],[['parents','parents'],['contact','p9']]],
  'p4-2':['experiences',['experienceText','groupRule','checkInfo'],[['activities','p3-1'],['parents','parents']]],
  'p4-3':['youth',['youthText','groupRule','brokenForm'],[['youthEvent','activity-youth'],['sparkEvent','activity-spark'],['contact','p9']]],
  'p4-4':['training',['trainingText','groupRule'],[['contact','p9']]],
  'p5-1':['partners',['partnerText'],[['contact','p9'],['volunteer','p5-2']]],
  'p5-2':['volunteer',['volunteerText'],[['contact','p9']]],
  'p6-sch':['scholarship',['scholarshipText','scholarshipDates'],[['potential','p6-1'],['leader','p6-1b'],['contact','p9']]],
  'p6-1':['potential',['scholarshipText','scholarshipDates','documentsText'],[['leader','p6-1b'],['contact','p9']]],
  'p6-1b':['leader',['scholarshipText','scholarshipDates','documentsText'],[['potential','p6-1'],['contact','p9']]],
  'p6-2':['resources',['resourcesText'],[['homePlay','p6-4'],['contact','p9']]],
  'p6-3':['documents',['documentsText','needsText'],[['resources','find-resources']]],
  'p6-4':['homePlay',['resourcesText'],[['resources','find-resources'],['parents','parents']]],
  'p7':['documents',['documentsText','resourcesText'],[['resources','find-resources'],['contact','p9']]],
  'p8':['reviews',['reviewsText'],[['activities','p3-1']]],
  'p9':['contact',['contactText','demo'],[]],
  'p10':['donate',['donateText','demo'],[]],
  'p12-4':['privacy',['privacyText'],[['contact','p9']]],
  'p12-5':['privacy',['privacyText'],[['contact','p9']]],
  'activity-youth':['youthEvent',['pending','groupRule','checkInfo'],[['contact','p9'],['youth','p4-3']]],
  'activity-kinball':['kinballEvent',['pending','checkInfo','parentRule'],[['contact','p9'],['experiences','p4-2']]],
  'activity-sailing':['sailingEvent',['pending','checkInfo','parentRule'],[['contact','p9'],['experiences','p4-2']]],
  'activity-spark':['sparkEvent',['pending','brokenForm','checkInfo'],[['contact','p9'],['youth','p4-3']]]
 };
 function applyAttributes(){
  document.documentElement.lang=language==='zh'?'zh-Hant':language;
  document.documentElement.dir=language==='ur'?'rtl':'ltr';
  document.body.classList.toggle('access-simple',simple());
  document.body.classList.toggle('easy-read',easy);
  document.body.classList.toggle('large-text',large);
  document.body.classList.toggle('guide-language',guideLanguage());
 }
 function setLanguage(value){
  if(!codes.includes(value))return;
  language=value;LANG=value==='zh'?'zh':'en';
  localStorage.setItem('visitorLanguage',language);localStorage.setItem('lang',LANG);
  route(true);
  document.getElementById('language-trigger')?.focus();
 }
 function languagePicker(){
  const chip=language==='zh'||language==='en'?`<span class="language-chip ${language==='zh'?'selected':''}">中文</span><span class="language-chip ${language==='en'?'selected':''}">English</span>`:`<span class="language-chip selected" lang="${language}">${names[language]}</span><span class="language-chip">${text('language')}</span>`;
  return `<details class="language-picker" dir="ltr"><summary id="language-trigger" aria-label="${text('language')}: ${names[language]}">${chip}<span aria-hidden="true" class="language-chevron">⌄</span></summary><div class="language-options" role="group" aria-label="${text('language')}">${codes.map(code=>`<button type="button" data-language="${code}" lang="${code==='zh'?'zh-Hant':code}" dir="ltr" aria-pressed="${code===language}"><span dir="${code==='ur'?'rtl':'ltr'}">${names[code]}</span>${code===language?'<span aria-hidden="true">✓</span>':''}</button>`).join('')}</div></details>`;
 }
 function toolbar(){
  return `<div class="access-toolbar"><a class="access-skip" href="#app">${text('skip')}</a><div class="access-controls"><button type="button" id="easy-read-toggle" aria-pressed="${easy}">${text('easy')}</button><button type="button" id="large-text-toggle" aria-pressed="${large}">${text(large?'normal':'large')}</button></div></div>`;
 }
 function bindControls(){
  document.querySelector('.access-skip').onclick=e=>{e.preventDefault();const main=document.getElementById('app');main.focus();main.scrollIntoView({block:'start',behavior:'instant'})};
  document.querySelectorAll('[data-language]').forEach(b=>b.onclick=()=>setLanguage(b.dataset.language));
  document.getElementById('easy-read-toggle').onclick=()=>{easy=!easy;localStorage.setItem('easyRead',String(easy));route(true)};
  document.getElementById('large-text-toggle').onclick=()=>{large=!large;localStorage.setItem('largeText',String(large));applyAttributes();document.getElementById('large-text-toggle').textContent=text(large?'normal':'large');document.getElementById('large-text-toggle').setAttribute('aria-pressed',String(large))};
 }
 const navItems=[['home','home'],['parents','parents'],['activities','p3-1'],['youth','p4-3'],['volunteer','p5-2'],['resources','find-resources'],['contact','p9']];
 function header(current){
  document.getElementById('top').innerHTML=toolbar()+`<div class="wrap"><div class="bar"><div class="logo">${logoMark}<span>親切<small>TREATS</small></span></div><div class="tools">${languagePicker()}<div class="header-socials">${socialIcons()}</div></div></div></div><div class="access-summary-navigation wrap"><span class="access-mode-badge">${text(easy?'easy':'summary')}</span><nav class="access-nav" aria-label="${text('menu')}">${navItems.map(([label,id])=>`<a href="#${id}" ${id===current?'aria-current="page"':''}>${text(label)}</a>`).join('')}</nav></div>`;
  bindControls();
 }
 function footer(){
  document.getElementById('foot').innerHTML=`<div class="access-footer wrap"><strong>TREATS</strong><p>${text('contactText')}</p><p dir="ltr"><a href="tel:+85228891332">2889 1332</a> · <a href="mailto:treats@treats.org.hk">treats@treats.org.hk</a></p><a href="#p12-5">${text('privacy')}</a></div>`;
 }
 const button=(label,id)=>`<a class="access-link" href="#${id}">${text(label)} <span aria-hidden="true">→</span></a>`;
 function enquiryActions(title){
  return `<div class="access-actions"><a class="access-link" href="mailto:treats@treats.org.hk?subject=${encodeURIComponent('TREATS enquiry: '+title)}">${text('email')} <span aria-hidden="true">↗</span></a><a class="access-link" href="tel:+85228891332">${text('call')} <bdi>2889 1332</bdi></a></div>`;
 }
 function render(id){
  const config=pages[id==='en'?'home':id]||(id.startsWith('a-')?pages['p3-2']:pages['find-resources']);
  const [title,paragraphs,links]=config;
  document.title=`${text(title)} | TREATS`;
  const stepPage=['home','parents','p3-1'].includes(id);
  const original=()=>`<aside class="access-source" aria-label="${text('source')}"><p>${text('simpleNote')}</p><div class="access-actions"><button type="button" class="access-link" data-open-language="zh">${text('originalZh')}</button><button type="button" class="access-link" data-open-language="en">${text('originalEn')}</button></div></aside>`;
  if(id==='activity-registration'&&registrationOrigin?.url){
   return `<div class="access-page wrap"><h1>${text('form')}</h1><p>${text('formText')}</p><p>${text('groupRule')}</p><a class="access-link" data-direct-form="true" href="${safe(registrationOrigin.url)}" target="_blank" rel="noopener">${text('openForm')} ↗</a>${button('activities','p3-1')}</div>`;
  }
  return `<div class="access-page wrap"><div class="access-illustrated-intro"><div><p class="access-kicker">TREATS · ${text(easy?'easy':'summary')}</p><h1>${text(title)}</h1><p class="access-summary-note">${text('simpleNote')}</p></div>${headerIllustration(id==='home'||id==='en'?'p2-1':id.startsWith('a-')?'p3-2':id)}</div><section aria-label="${text('summary')}">${paragraphs.map(key=>`<p class="access-paragraph">${text(key)}</p>`).join('')}</section>${stepPage?`<section class="access-steps" aria-labelledby="access-step-title"><h2 id="access-step-title">${text('important')}</h2><ol>${['step1','step2','step3'].map(key=>`<li>${text(key).replace(/^[1-3१-३۱-۳][.۔]\s*/,'')}</li>`).join('')}</ol></section>`:''}${links.length?`<section aria-labelledby="access-next-title"><h2 id="access-next-title">${text('next')}</h2><div class="access-actions">${links.map(([label,page])=>button(label,page)).join('')}</div></section>`:''}<section class="access-contact" aria-label="${text('contact')}">${enquiryActions(text(title))}${id==='p10'?`<p>${text('hotline')}: <a href="tel:+85234272024"><bdi>3427 2024</bdi></a></p><a class="access-link" href="https://www.treats.org.hk/" target="_blank" rel="noopener">${text('official')} ↗</a>`:''}<p><bdi>treats@treats.org.hk</bdi></p></section>${original()}</div>`;
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const picker=document.querySelector('.language-picker[open]');if(picker){picker.open=false;document.getElementById('language-trigger').focus();}}});
 document.addEventListener('click',e=>{
  if(!e.target.closest('.language-picker'))document.querySelectorAll('.language-picker[open]').forEach(p=>p.open=false);
  const original=e.target.closest('[data-open-language]');
  if(!original)return;
  easy=false;localStorage.setItem('easyRead','false');setLanguage(original.dataset.openLanguage);
 });
 applyAttributes();
 return {toolbar,languagePicker,bindControls,header,footer,render,simple,applyAttributes,setLanguage};
})();
