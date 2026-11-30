/* Visitor routes and confirmed information. Unknown arrangements remain explicit. */
(function(){
'use strict';
const pair=(zh,en)=>[zh,en];
const copy=(zh,en)=>t(zh,en);
const safe=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(label,page)=>`<a class="btn small blue" href="#${page}">${copy(...label)} →</a>`;
const enquiry=(title,from)=>`<a class="btn small blue" href="#p9" data-enquiry="${safe(title[0])}" data-enquiry-en="${safe(title[1])}" data-origin="${safe(from)}">${copy('查詢參加方法','Ask how to take part')} →</a>`;
// Block headings are translated at render time, including after an interface switch.
KINDS.visitor=b=>`<div class="visitor-content">${b.render()}</div>`;
const note=()=>`<p class="visitor-note">${copy('部分服務由學校或機構統一安排。個別家長可以先了解活動，再向親切或孩子的學校／社工查詢參加方法；各項目的資格及安排以個別計劃確認為準。','Some services are arranged through schools or organisations. Parents can explore the programmes, then ask TREATS or their child’s school or social worker how to take part. Eligibility and arrangements must be confirmed for each programme.')}</p>`;
PAGES['parents']={c:'green',t:pair('家長與個人參加指南','Guide for parents and individuals'),crumb:'首頁',blocks:[
 {id:'parent-start',h:'先了解孩子可以怎樣參加',k:'visitor',render:()=>`${note()}<div class="visitor-actions">${link(pair('查看活動及參加資料','Explore activities and participation details'),'p3-1')}${enquiry(pair('家長／個人參加活動','Taking part as a parent or individual'),'parents')}${link(pair('居家親子資源','Activities to try at home'),'p6-4')}</div>`},
 {id:'parent-workshop',h:'親子共融教育',k:'visitor',render:()=>`<h3>${copy('「親親‧融融」家長坊','Parent workshops')}</h3><p>${copy('對象為幼稚園及小學家長。每節 1.5 小時、30 人，每節 $1,200（原頁列明由 2023 年 6 月 1 日起生效）。活動可於學校、中心或網上舉行。此為項目資料，並非已確認開班日期。','For parents of kindergarten and primary school children. Each session lasts 1.5 hours for 30 participants and costs HK$1,200 (the source page states that fees took effect on 1 June 2023). Sessions may be held at a school, centre or online. These are programme details, not a confirmed event schedule.')}</p><p>${copy('網上表格供學校及團體申請；個別家長請先查詢，或向學校／社工了解是否可統一安排。','The online form is for schools and groups. Individual parents should enquire first, or ask their school or social worker about group arrangements.')}</p><div class="visitor-actions">${enquiry(pair('「親親‧融融」家長坊','Parent workshops'),'parents')}${link(pair('查看共融教育完整資料','Read the full inclusive education information'),'p4-1')}</div>`},
 {id:'parent-needs',h:'按需要尋找資源',k:'visitor',render:()=>`<p>${copy('想了解特殊教育需要（SEN）、自閉症與共融參與？先從共融教育、親子資源及研究資料認識不同需要。參加資格須按個別計劃確認，網站資訊不代表診斷或治療服務。','Looking for information about special educational needs (SEN), autism and inclusion? Explore inclusive education, family resources and research. Eligibility is programme-specific; this information does not describe diagnostic or treatment services.')}</p>${link(pair('按需要尋找資源','Find resources by need'),'find-resources')}`}
]};
PAGES['find-resources']={c:'blue',t:pair('按需要尋找共融資源','Find inclusion resources by need'),crumb:'共融資源',blocks:[
 {id:'needs-start',h:'你想了解甚麼？',k:'visitor',render:()=>`<p>${copy('毋須先認識「共融」一詞。你可以從以下需要開始，查看網站已有的服務與資料。','You do not need to know the word “inclusion” to get started. Choose what you need to explore the services and information on this site.')}</p><div class="grid g3">${[
  [pair('特殊教育需要（SEN）／自閉症與共融','Special educational needs (SEN), autism and inclusion'),pair('認識不同能力與背景的孩子怎樣一起學習、遊戲和參與。','Learn how children of different abilities and backgrounds can learn, play and take part together.'),'p4-1'],
  [pair('在家與孩子一起玩','Play and learn at home'),pair('查看居家親子遊樂點子。','Explore activities for parents and children at home.'),'p6-4'],
  [pair('家長想了解參加方法','Participation guidance for parents'),pair('分清個人查詢與學校／機構申請。','Understand individual enquiries and school or group applications.'),'parents'],
  [pair('少數族裔青年與家庭','Ethnic minority youth and families'),pair('了解青年發展與少數族裔服務。','Explore youth development and ethnic minority services.'),'p4-3'],
  [pair('了解共融研究','Research on inclusion'),pair('查閱共融研究及相關資料。','Read research and information about inclusion.'),'p6-3'],
  [pair('尋找共融遊戲','Find inclusive games'),pair('查閱網站的文件、遊戲與刊物。','Explore documents, games and publications.'),'p7']
 ].map(([h,p,to])=>`<div class="fcard"><h3>${copy(...h)}</h3><p>${copy(...p)}</p>${link(pair('查看資料','Explore'),to)}</div>`).join('')}</div><p class="visitor-note">${copy('這些連結指向共融教育及參與資訊，不代表 TREATS 提供自閉症診斷、治療或個別療育服務。如需確認服務是否適合孩子，請向親切查詢。','These links provide information about inclusive education and participation. They do not indicate that TREATS provides autism diagnosis, treatment or individual therapy. Contact TREATS to confirm whether a service is suitable for your child.')}</p>`}
]};
ROLES[0][2]='先了解孩子可以怎樣參加，再選活動或親子資源';
ROLES[0][3]=[['家長與個人參加指南','parents'],['查看活動及參加資料','p3-1'],['居家親子資源','p6-4']];
NAV.find(n=>n.zh==='共融資源').kids.unshift('find-resources');
const eventInfo=[
 ['activity-youth',pair('青少年共融大使訓練計劃','Youth Inclusion Ambassador Training Programme'),pair('主流及特殊學校學生；實際年齡及提名方式待確認。','Students from mainstream and special schools; ages and nomination arrangements need confirmation.'),'p4-3'],
 ['activity-kinball',pair('共融健球計劃','Inclusive Kin-Ball Programme'),pair('參加對象及年齡待確認。','Participant eligibility and ages need confirmation.'),'p4-2'],
 ['activity-sailing',pair('共融帆船計劃','Inclusive Sailing Programme'),pair('參加對象及年齡待確認。','Participant eligibility and ages need confirmation.'),'p4-2'],
 ['activity-spark',pair('動起來！少數族裔青年運動導師培訓計劃（EM SPARK）','Move It! Ethnic Minority Youth Sports Mentor Training (EM SPARK)'),pair('少數族裔青年；實際年齡及申請資格待確認。','Ethnic minority youth; ages and application eligibility need confirmation.'),'p4-3']
];
const activityFilter=PAGES['p3-1'].blocks.find(b=>b.items&&b.k==='filter');
activityFilter.h='活動分類與招募資料';
activityFilter.cats=activityFilter.cats.map(c=>c==='現正招募'?'招募資料':c);
const events=activityFilter.items;
eventInfo.forEach(([id,title,audience,service],i)=>{
 const card=events[i];
 card.to=id;card.go='查看參加資料';card.d='招募安排待確認';card.cat='招募資料';
 card.p='先了解參加對象及申請方式；日期、費用及名額須向親切確認。';
 card.participation={audience,method:pair('個人／團體申請方式待確認','Individual / group application route: to be confirmed')};
 PAGES[id]={c:'blue',t:title,crumb:'活動',blocks:[
  {id:id+'-details',h:'參加前先了解',k:'visitor',render:()=>`${id==='activity-spark'?`<div class="visitor-actions"><a class="btn small blue" data-direct-form="true" href="forms/ethnic-minority.html">${copy('報名','Register')}</a></div><p>${copy('報名表為示範版本，資料不會傳送，亦不會完成正式報名。','The registration form is a demo. No data is sent and no application is submitted.')}</p>`:''}<p class="visitor-note">${copy('此頁列出現有項目資料；尚未確認現時是否接受報名。請先向親切確認，並勿將活動介紹視為已成功留位。','This page summarises available programme information. Whether applications are currently open has not been confirmed. Please check with TREATS; viewing this page does not reserve a place.')}</p><dl class="participation-facts">${[
   [pair('參加對象','Who can take part'),audience],
   [pair('申請方式','How to apply'),pair('個人或學校／機構申請方式待確認。請先查詢；如經學校或機構安排，可向老師或社工了解。','Individual and school / organisation application routes need confirmation. Enquire first; for group arrangements, ask your teacher or social worker.')],
   [pair('日期及截止日期','Dates and deadline'),pair('待確認','To be confirmed')],
   [pair('地點','Venue'),pair('待確認','To be confirmed')],
   [pair('費用','Fee'),pair('待確認','To be confirmed')],
   [pair('名額','Places'),pair('待確認','To be confirmed')]
  ].map(([k,v])=>`<div><dt>${copy(...k)}</dt><dd>${copy(...v)}</dd></div>`).join('')}</dl><div class="visitor-actions">${enquiry(title,id)}${link(pair('了解相關服務','Explore the related service'),service)}${link(pair('返回活動列表','Back to activities'),'p3-1')}</div><p>${copy('正式查詢：','For an actual enquiry: ')}<a href="tel:+85228891332">2889 1332</a> · <a href="mailto:treats@treats.org.hk?subject=${encodeURIComponent(copy(...title))}">treats@treats.org.hk</a></p>`}
 ]};
});
// Show the individual/group distinction before the long service description.
PAGES['p4-1'].blocks.unshift({id:'education-participation',h:'家長與學校：參加方法',k:'visitor',render:()=>`${note()}<div class="visitor-actions">${link(pair('我是家長／個人','I am a parent / individual'),'parents')}${link(pair('按需要尋找資源','Find resources by need'),'find-resources')}</div>`});
// The historical EM SPARK short link now returns “file does not exist”.
// Use labelled enquiries until TREATS supplies a working application form.
const volunteerTitle=pair('親切義工簡介會及訓練申請','TREATS volunteer briefing and training application');
const actualEnquiry=(title)=>`<a class="btn small blue" href="mailto:treats@treats.org.hk?subject=${encodeURIComponent(copy(...title))}">${copy('自行發送電郵查詢','Send an enquiry by email')} ↗</a><a class="btn small blue" href="tel:+85228891332">${copy('致電','Call')} 2889 1332</a>`;
const volunteerBlock=PAGES['p5-2'].blocks.find(b=>b.id==='p5-2-3');
volunteerBlock.k='visitor';delete volunteerBlock.go;
volunteerBlock.render=()=>`<p>${copy('親切定期舉辦義工簡介會及相關訓練。你可以先查詢申請方法、簡介會日期及訓練安排。','TREATS holds volunteer briefings and training. Ask about the application process, briefing dates and training arrangements.')}</p><p class="visitor-note">${copy('你可以開啟義工報名表填寫及預覽。此表格為示範版本，資料不會傳送至親切，亦不會完成正式報名；正式申請請以以下電郵或電話查詢。','Open the volunteer registration form to fill it in and preview it. This is a demo: your details are not sent to TREATS and no application is submitted. For an actual application, enquire by email or phone.')}</p><div class="visitor-actions"><a class="btn small blue" data-direct-form="true" href="forms/volunteer.html">${copy('義工報名表','Volunteer registration form')}</a>${actualEnquiry(volunteerTitle)}${enquiry(volunteerTitle,'p5-2')}</div>`;
const spark={id:'spark-enquiry',h:'查詢參加方法',k:'visitor'};
const workplaceIndex=PAGES['p4-3'].blocks.findIndex(b=>b.id==='p4-3-2-2');
PAGES['p4-3'].blocks.splice(workplaceIndex,0,spark);
const stories=[];
const sparkTitle=eventInfo[3][1];
spark.k='visitor';spark.render=()=>`<p class="visitor-note">${copy('你可以開啟示範報名表填寫及預覽，資料不會傳送或完成正式報名。請先以電郵或電話向親切確認是否接受申請，以及個人或團體參加方法。','You can fill in and preview the demo registration form. No data is sent and no application is submitted. Email or call TREATS to check whether applications are open and how individuals or groups can take part.')}</p><div class="visitor-actions"><a class="btn small blue" data-direct-form="true" href="forms/ethnic-minority.html">${copy('報名','Register')}</a>${actualEnquiry(sparkTitle)}${enquiry(sparkTitle,'p4-3')}</div><div class="visitor-actions">${stories.map(([label,url])=>`<a class="btn small blue" href="${safe(url)}" target="_blank" rel="noopener">${LANG==='en'?trs(label):label} ↗</a>`).join('')}</div>`;
// This shared external form is explicitly for schools and groups.
for(const page of Object.values(PAGES))for(const b of page.blocks||[])if(b.go&&b.go[1]==='https://docs.google.com/forms/d/e/1FAIpQLScrcIjN1xvqOmGoZxCnN6Ft3QzyNxeWzY8ck0rBS-TwWXPamQ/viewform')b.go[0]='學校及團體網上報名';
Object.assign(EN,{
 '先了解孩子可以怎樣參加，再選活動或親子資源':'Find out how your child can take part, then explore activities or family resources',
 '家長與個人參加指南':'Guide for parents and individuals','查看活動及參加資料':'Explore activities and participation details','居家親子資源':'Activities to try at home',
 '先了解孩子可以怎樣參加':'How your child can take part','親子共融教育':'Parent-child inclusive education','按需要尋找資源':'Find resources by need','你想了解甚麼？':'What would you like to find?',
 '家長與學校：參加方法':'Participation guidance for parents and schools','參加前先了解':'Before you take part','查看參加資料':'View participation details','查詢參加方法':'Ask how to take part',
 '活動分類與招募資料':'Activity categories and application information','招募資料':'Application information','招募安排待確認':'Application status to be confirmed','先了解參加對象及申請方式；日期、費用及名額須向親切確認。':'Check who can take part and how to apply. Confirm dates, fees and availability with TREATS.'
});
})();
