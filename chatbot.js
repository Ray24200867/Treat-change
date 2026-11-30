/* TREATS on-site guide: local navigation and site-content search. No external API. */
(function(){
'use strict';
const topics=[
 {id:'needs',keys:['特殊教育','特殊需要','SEN','自閉症','自闭症','autism','autistic','special educational needs','家長','家长','parent'],zh:'按需要尋找共融資源',en:'Find inclusion resources by need',page:'find-resources',zhText:'你可以先了解共融教育、親子資源及家長參加指南。部分活動由學校或機構安排；參加方法須按個別計劃確認。這些資訊不代表診斷或治療服務。',enText:'Explore inclusive education, family resources and guidance for parents. Some activities are arranged through schools or organisations; confirm the application route for each programme. These pages do not describe diagnostic or treatment services.'},
 {id:'events',keys:['報名','报名','參加活動','参加活动','活動','活动','招募','register','registration','sign up','events','activities','activity'],zh:'最新活動與報名',en:'Activities & registration',page:'p3-1',zhText:'先到「最新活動」查看參加資料，確認個人或團體申請方式。未列明的資格、日期及費用須向親切查詢；「查詢參加方法」會帶上活動名稱，示範表格不會寄出。',enText:'Open Latest Activities and check participation details, including individual or group applications. Ask TREATS to confirm any missing eligibility, dates or fees. “Ask how to take part” carries the programme name into the demo enquiry form, which does not send messages.'},
 {id:'volunteer',keys:['義工','义工','志願','志愿','volunteer','volunteering','幫小朋友','帮小朋友'],zh:'成為親切義工',en:'Become a volunteer',page:'p5-2',zhText:'「親切義工」介紹一般義工、引領員及組長，以及義工簡介會、訓練和申請方法。你可以先了解服務內容，再查看申請說明。',enText:'TREATS Volunteers explains volunteer roles, briefings, training and how to apply. Start with the service introduction, then follow the application instructions.'},
 {id:'scholarship',keys:['獎學金','奖学金','scholarship','資助學','资助学'],zh:'獎學金',en:'Scholarships',page:'p6-sch',zhText:'網站有「親切共融潛能獎學金」及「親切共融領袖獎學金」。選擇一個計劃後，可查看資格、申請流程、常見問題及申請文件。',enText:'Choose the Inclusive Potential Scholarship or the Inclusive Leader Scholarship, then check eligibility, application steps, FAQs and documents.'},
 {id:'potential',keys:['潛能獎學金','潜能奖学金','potential scholarship'],zh:'親切共融潛能獎學金',en:'Inclusive Potential Scholarship',page:'p6-1',zhText:'這裡有潛能獎學金的計劃詳情。請按頁內的申請資格、重要日期及常見問題確認安排，再查看申請文件。',enText:'This page contains the Potential Scholarship details. Check eligibility, important dates and FAQs before opening the application documents.'},
 {id:'leader',keys:['領袖獎學金','领袖奖学金','leader scholarship'],zh:'親切共融領袖獎學金',en:'Inclusive Leader Scholarship',page:'p6-1b',zhText:'領袖獎學金的詳細介紹、申請安排、常見問題和文件都在這一頁。',enText:'Find the Leader Scholarship introduction, application arrangements, FAQs and documents on this page.'},
 {id:'donate',keys:['捐款','捐錢','捐钱','月捐','donat','monthly gift','support financially'],zh:'捐款支持',en:'Donation information',page:'p10',zhText:'「捐款支持」有捐款用途、方式及常見問題。月捐查詢可致電 3427 2024；正式付款及辦理安排請依照頁面說明或向親切確認。',enText:'Donation information covers how gifts are used, donation methods and FAQs. For monthly giving, call 3427 2024; follow the page instructions or contact TREATS to confirm payment arrangements.'},
 {id:'school',keys:['學校','学校','老師','老师','幼稚園','幼儿园','小學','小学','中學','中学','school','teacher','kindergarten'],zh:'學校共融教育',en:'Inclusive education for schools',page:'p4-1',zhText:'「共融教育」按幼稚園、小學及中學介紹講座、體驗工作坊與共融活動。先選擇學生年齡或學校類別，再查看活動資料及報名。',enText:'Inclusive Education lists talks, workshops and activities for kindergartens, primary schools and secondary schools. Choose the relevant age group, then check programme details and registration.'},
 {id:'training',keys:['培訓','培训','專業訓練','专业训练','社工','training','workshop for','social worker'],zh:'專業培訓',en:'Professional training',page:'p4-4',zhText:'「專業培訓」介紹學校、教師、社工及兒童服務工作者的培訓內容，也可按機構需要查詢安排。',enText:'Professional Training includes training for schools, teachers, social workers and child-service workers. Contact TREATS to discuss arrangements for your organisation.'},
 {id:'sports',keys:['運動','运动','健球','欖球','榄球','帆船','龍舟','龙舟','sports','sport','sailing','rugby','dragon boat','kinball','kin-ball'],zh:'運動零界限',en:'Sport for all',page:'p4-2',section:'p4-2-3',zhText:'「共融體驗活動」的「運動零界限」有欖球、帆船、龍舟及健球計劃介紹。先查看對象及活動資料，再到頁內「報名」了解申請方法。',enText:'Sport for All on Inclusion Experiences covers rugby, sailing, dragon boating and Kin-ball. Read the target group and activity details, then use Registration on that page.'},
 {id:'creative',keys:['創意','创意','藝術','艺术','畫畫','画画','小廚師','小厨师','art','creative','cooking'],zh:'創意無界限',en:'Creative inclusion activities',page:'p4-2',section:'p4-2-2',zhText:'「創意無界限」透過藝術及創意活動讓不同能力的參加者一起創作。可在這裡了解活動內容、對象和報名方法。',enText:'Creative inclusion activities bring people of different abilities together through art and creativity. Find programme details, target groups and registration here.'},
 {id:'youth',keys:['青年','青少年','職場','职场','實習','实习','youth','teen','intern','career','esha','benson','故事'],zh:'青年發展',en:'Youth development',page:'p4-3',zhText:'「青年發展」有共融大使訓練、職場共融體驗及少數族裔青年服務。可按你希望參加的計劃查看內容和報名。',enText:'Youth Development includes youth ambassador training, workplace experiences and ethnic minority youth services. Choose a programme for details and registration.'},
 {id:'minority',keys:['少數族裔','少数族裔','ethnic','minority','動起來','动起来','sport play out'],zh:'少數族裔青年服務',en:'Ethnic minority youth services',page:'p4-3',section:'p4-3-2',zhText:'這裡介紹少數族裔青年服務，包括運動導師培訓、社區參與及職場體驗。你可以先閱讀計劃介紹，再查看頁內報名入口。',enText:'Explore ethnic minority youth services, including sports leader training, community participation and workplace experiences. Read the programme introduction, then use the page’s registration entry.'},
 {id:'reviews',keys:['回顧','回顾','以前活動','以前活动','過往','过往','review','past event','photos','照片'],zh:'活動回顧',en:'Event reviews',page:'p3-2',zhText:'「活動回顧」按年月排列活動。按照片、標題或「閱讀全文」可在新分頁開啟對應的 Facebook 原帖。',enText:'Event Reviews groups activities by month. Click a photo, title or Read more to open its original Facebook post in a new tab.'},
 {id:'documents',keys:['下載','下载','表格','文件','年報','年报','download','form','document','annual report'],zh:'文件與刊物',en:'Documents & publications',page:'p7',zhText:'「文件與刊物」集中整理活動資料、表格與刊物。如果你要申請獎學金，也可以直接到該獎學金頁面的「申請文件」。',enText:'Documents & Publications collects programme information, forms and publications. Scholarship applicants can also use Application Documents on the relevant scholarship page.'},
 {id:'contact',keys:['聯絡','联络','聯繫','联系','電話','电话','電郵','邮箱','地址','地圖','地图','contact','phone','email','address','map','真人','人工','human'],zh:'聯絡親切',en:'Contact TREATS',page:'p9',zhText:'你可以致電 2889 1332，或電郵 treats@treats.org.hk。「聯絡我們」也有查詢表格、地址及地圖。',enText:'Call 2889 1332 or email treats@treats.org.hk. Contact Us also provides an enquiry form, address and map.'},
 {id:'partner',keys:['企業','企业','商界','合作','贊助','赞助','corporate','company','partner','sponsor'],zh:'商界伙伴',en:'Corporate partnerships',page:'p5-1',zhText:'「商界伙伴」介紹贊助活動、企業義工及合作方式。你可先了解選項，再聯絡親切討論合作。',enText:'Corporate Partnerships explains sponsorship, employee volunteering and collaboration options. Explore the options, then contact TREATS to discuss a partnership.'},
 {id:'videos',keys:['影片','視頻','视频','youtube','video'],zh:'共融遊樂點子與影片',en:'Play ideas & videos',page:'p6-4',zhText:'這裡有遊戲化運動及創意活動影片，可直接在網頁內觀看；也可到首頁觀看親切介紹影片。',enText:'Watch sport-play and creative activity videos directly on this page. The homepage also has a TREATS introduction video.'},
 {id:'about',keys:['親切是','亲切是','關於','关于','理念','共融是','what is treats','about treats','what is inclusion'],zh:'認識親切',en:'About TREATS',page:'p2-1',zhText:'「有關親切」介紹機構理念與主要服務。如果你想了解共融的意思，也可以查看「共融是甚麼」。',enText:'About TREATS introduces the organisation and its services. To learn about inclusion, explore What is inclusion as well.'}
];
const norm=s=>s.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu,'');
function classify(query){const q=norm(query),raw=query.toLowerCase();return topics.map(x=>{const matches=x.keys.filter(k=>/^[a-z ]+$/i.test(k)?new RegExp('\\b'+k.replace(/ /g,'\\s+')+(/^(donat|intern|teen)$/.test(k)?'[a-z]*':'s?\\b'),'i').test(raw):q.includes(norm(k)));const size=Math.max(0,...matches.map(k=>norm(k).length));return {item:x,score:size?Math.max(1,size+(matches.length-1)*.5-(x.id==='events'?2:x.id==='documents'?1:0)):0};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);}
function baseAnswer(query,ctx,lang){
 const en=lang==='en',q=query.trim();
 if(!q)return {type:'empty'};
 if(/^(你好|您好|嗨|hello|hi|hey|多謝|谢谢|謝謝|thanks|thank you)[!！。 .]*$/i.test(q))return {type:'greeting',text:en?'Hello! Tell me what you would like to do, and I’ll help you find the right page.':'你好！告訴我你想做甚麼，我會幫你找合適的頁面。',links:[]};
 let ranked=classify(q),follow=/報名|报名|申請|申请|register|apply|sign.?up/i.test(q);
 if(/怎麼參加|怎么参加|怎樣參加|怎样参加|如何參加|如何参加|點參加|点参加|點報|点报|點申請|点申请|怎么申请|如何申請|可唔可以|可以嗎|可以吗|一個人|一个人|單人|单人|幾錢|多少钱|個人|个人|用英文|用普通話|用普通话|用廣東話|用广东话|how (?:do i |can i )?(?:apply|join)|how much|individual|alone|in english|in cantonese|in mandarin|what next/i.test(q))follow=true;
 const specific=ranked.filter(x=>!['events','documents'].includes(x.item.id));
 if(follow&&ctx&&!specific.length&&q.length<55){const item=topics.find(x=>x.id===ctx);if(item&&['sports','creative','youth','minority','volunteer','potential','leader','school','training'].includes(ctx))return {type:'topic',context:ctx,text:en?'Read this programme’s eligibility and application instructions first. Forms labelled for schools or groups are for organisations. Individuals should enquire about their application route. The demo enquiry form does not send messages.':'請先閱讀這個計劃的參加資格及申請方式。只有標示學校／團體申請的表格才適用於機構；個別參加者或未列明的安排請向親切查詢。示範查詢表格不會寄出。',links:[item,topics.find(x=>x.id==='contact')]};}
 if(ranked.length){const top=ranked[0].item;return {type:'topic',context:top.id,text:en?top.enText:top.zhText,links:[top,...ranked.slice(1).filter(x=>x.score>=3&&x.item.page!==top.page).slice(0,1).map(x=>x.item)]};}
 return {type:'search',text:en?'I haven’t found a clear match yet. Try a programme name, or tell me whether you want to join an activity, volunteer, apply for a scholarship or contact TREATS.':'暫時未找到明確對應的內容。你可以輸入計劃名稱，或告訴我你想報名活動、做義工、申請獎學金，還是聯絡親切。',links:[]};
}

function detectLanguage(query,previous='zh-HK'){
 const q=query.trim();
 if(/^(hello|hi|hey)[!！. ]*$/i.test(q))return 'en';
 if(/(?:用|以|請用|请用).{0,3}(?:英文|英语|英語)|(?:reply|answer|respond|speak)\s+(?:to me\s+)?in\s+english/i.test(q))return 'en';
 if(/(?:用|以).{0,3}(?:粵語|粤语|廣東話|广东话)|in cantonese/i.test(q))return 'zh-HK';
 if(/(?:用|以).{0,3}(?:普通話|普通话|國語|国语)|in mandarin/i.test(q))return /[话语国]/.test(q)?'zh-CN':'zh-Hant';
 if(/點樣|點做|點報|點參|係|唔|咩|喺|嘅|佢|哋|冇|攞|嚟|畀|咁|吓/.test(q))return 'zh-HK';
 if(/[这吗么个义报学为请联额费资参问办际钱户动须]/.test(q))return 'zh-CN';
 if(/怎麼|如何|是否|可以嗎|請問|什麼|這個|謝謝/.test(q))return 'zh-Hant';
 if(/[\u3400-\u9fff]/.test(q))return previous.startsWith('zh')?previous:'zh-HK';
 if(/^(?:ok|okay|yes|no|thanks?|SEN|TREATS|EM\s*SPARK|[\d\s?!.,]+)$/i.test(q))return previous;
 if(/[a-z]{3}/i.test(q))return 'en';
 return previous;
}
const CHAT_TEXT={
 needs:['你可以先睇共融教育、親子資源同家長參加指南。部分活動要經學校或機構安排，實際參加方法要向親切確認。呢啲係共融參與資訊，唔係診斷或治療服務。','你可以先查看共融教育、亲子资源和家长参加指南。部分活动由学校或机构安排，请向亲切确认参加方法。这些是共融参与信息，不是诊断或治疗服务。'],
 events:['你可以先去「最新活動」揀計劃，睇清楚參加對象同個人／團體申請方式。未列明嘅日期、費用同名額要向親切確認；示範查詢表格唔會寄出。','请先到“最新活动”选择计划，查看参加对象及个人或团体申请方式。未列明的日期、费用和名额请向亲切确认；示范查询表格不会发送。'],
 volunteer:['想做義工，可以先睇義工介紹，再問簡介會同訓練安排。網站暫時冇已核實可用嘅正式申請表；你可以用頁面嘅電郵或電話問點申請。','想做义工，可以先查看义工介绍，再询问简介会和培训安排。网站暂时没有已核实可用的正式申请表，请通过页面的邮箱或电话询问申请方法。'],
 scholarship:['親切有共融潛能同共融領袖獎學金。兩個計劃嘅資格同日期唔同，揀好計劃後先睇指引；舊年度日期唔代表而家接受申請。','亲切有共融潜能和共融领袖奖学金。两个计划的资格和日期不同，请先选择计划并阅读指南；往年日期不代表现在开放申请。'],
 potential:['呢頁有共融潛能獎學金嘅資格、申請指引同文件。請先確認最新年度同截止日期，唔好將舊年度資料當成而家開放申請。','这页有共融潜能奖学金的资格、申请指南和文件。请先确认最新年度和截止日期，不要把往年信息当作现在开放申请。'],
 leader:['呢頁有共融領袖獎學金嘅介紹、資格同申請文件。請先確認最新年度同截止日期。','这页有共融领袖奖学金的介绍、资格和申请文件。请先确认最新年度和截止日期。'],
 donate:['捐款頁有用途、方式同常見問題。月捐查詢可以打 3427 2024。本站付款介面係示範，唔會扣款或發收據；正式捐款安排要向親切確認。','捐款页有用途、方式和常见问题。月捐查询请致电 3427 2024。本站付款界面是示范，不会扣款或发出收据；正式捐款安排请向亲切确认。'],
 school:['共融教育頁有幼稚園、小學同中學嘅講座及工作坊。網上表格係畀學校同團體用；個別家長請先問親切，或者問老師／社工可唔可以經學校參加。','共融教育页有幼儿园、小学和中学的讲座与工作坊。网上表格适用于学校和团体；个人家长请先联系亲切，或询问老师、社工能否通过学校参加。'],
 training:['呢頁有畀學校、老師、社工同兒童服務工作者嘅培訓介紹。你可以先講清楚機構需要，再問主題、日期同費用。','这页介绍学校、教师、社工和儿童服务工作者的培训。请先说明机构需要，再确认主题、日期和费用。'],
 sports:['呢頁有欖球、帆船、龍舟同健球等共融運動介紹。想參加嘅話，先確認對象、個人或團體申請方式、日期同費用；唔係睇咗頁面就已經留位。','这页介绍橄榄球、帆船、龙舟和健球等共融运动。请先确认对象、个人或团体申请方式、日期和费用；查看页面并不代表已经预留名额。'],
 creative:['創意無界限有藝術同創作活動，畀唔同能力嘅參加者一齊合作。你可以先睇活動資料，再問清楚參加資格同申請方法。','创意活动让不同能力的参加者一起合作。请先查看活动信息，再确认资格和申请方法。'],
 youth:['青年發展頁有共融大使、職場體驗同少數族裔計劃。揀好計劃後，要先確認年齡、資格同而家接唔接受申請。','青年发展页有共融大使、职场体验和少数族裔计划。请先选择计划，再确认年龄、资格及现在是否接受申请。'],
 minority:['呢頁有少數族裔青年嘅運動導師培訓同職場體驗。舊運動導師報名表已經失效，請用頁面嘅電郵或電話問最新安排。','这页介绍少数族裔青年的运动导师培训和职场体验。旧运动导师报名表已经失效，请通过页面的邮箱或电话询问最新安排。'],
 reviews:['活動回顧按年月排好。你可以撳相片、標題或者「閱讀全文」去睇原帖。過往活動唔代表而家仲可以報名。','活动回顾按年月排列。点击照片、标题或“阅读全文”可以查看原帖。过去的活动不代表现在仍可报名。'],
 documents:['文件與刊物頁集中放咗活動資料、表格同刊物。如果係申請獎學金，可以直接去嗰個計劃頁睇申請文件。','文件与刊物页集中提供活动资料、表格和刊物。申请奖学金时，也可以直接到对应计划页查看申请文件。'],
 contact:['你可以打 2889 1332，或者電郵 treats@treats.org.hk 聯絡親切。本站查詢表格只係示範，唔會寄出；正式查詢要自己發電郵或打電話。','请致电 2889 1332 或发送邮件至 treats@treats.org.hk 联系亲切。本站查询表格只是示范，不会发送；正式查询请自行发邮件或打电话。'],
 partner:['商界伙伴頁有贊助、企業義工同合作方式。你可以先睇選項，再聯絡親切傾安排。','商界伙伴页介绍赞助、企业义工和合作方式。可以先查看选项，再联系亲切讨论安排。'],
 videos:['呢頁有遊戲化運動同創意活動影片，可以直接睇。首頁亦有親切介紹片。','这页有游戏化运动和创意活动视频，可以直接观看。首页也有亲切介绍视频。'],
 about:['有關親切頁有機構介紹同主要服務。如果想知共融係咩，可以再睇共融介紹同資源頁。','关于亲切页有机构介绍和主要服务。想了解共融的含义，也可以查看共融介绍和资源页。']
};
function answer(query,ctx,previous='zh-HK'){
 const language=detectLanguage(query,previous),a=baseAnswer(query,ctx,language==='en'?'en':'zh');a.language=language;
 if(language==='en'){
  if(a.context==='volunteer')a.text='To volunteer, read the briefing and training information. There is no verified working application form on this site. Use the email or phone enquiry links to ask how to apply.';
  if(a.context==='minority')a.text='Explore ethnic minority youth programmes. The old sports mentor application form no longer works. Email or call TREATS to confirm the current application arrangements.';
  if(a.context==='sports')a.text='Explore inclusive rugby, sailing, dragon boating and Kin-Ball. Confirm eligibility, individual or group application arrangements, dates and fees with TREATS. Viewing a programme does not reserve a place.';
  if(a.context==='contact')a.text='Call 2889 1332 or email treats@treats.org.hk. The site enquiry form is a demo and does not send messages.';
  return a;
 }
 const column=language==='zh-CN'?1:0;
 if(a.context&&CHAT_TEXT[a.context]&&(language==='zh-HK'||language==='zh-CN'))a.text=CHAT_TEXT[a.context][column];
 if(a.type==='greeting')a.text=language==='zh-HK'?'你好！想搵活動、做義工，定係查其他資料？你講畀我知，我幫你搵入口。':language==='zh-CN'?'你好！你想参加活动、做义工，还是查询其他信息？我可以帮你找到对应页面。':a.text;
 if(a.type==='search')a.text=language==='zh-HK'?'我暫時未搵到明確對應嘅內容。你可以講計劃名，或者話畀我知想報活動、做義工、申請獎學金，定聯絡親切。':language==='zh-CN'?'暂时没有找到明确对应的内容。请提供计划名称，或告诉我你想参加活动、做义工、申请奖学金还是联系亲切。':a.text;
 return a;
}

function searchSite(query,pages,language,translate=x=>x){
 const terms=query.toLowerCase().match(/[a-z]{3,}|[\u3400-\u9fff]{2,}/g)||[];
 const stop=new Set(['the','can','you','please','find','want','looking','for','how','where','this','that']);
 const words=terms.filter(w=>!stop.has(w));if(!words.length)return [];
 const results=[];
 Object.entries(pages).forEach(([page,p])=>{const title=language==='en'?p.t?.[1]:p.t?.[0];
 (p.blocks||[]).forEach(b=>{const h=language==='en'?translate(b.h||''):b.h||'';
 const body=JSON.stringify(b).replace(/<[^>]*>/g,' ').toLowerCase(),heading=(h+' '+title).toLowerCase();
 const hits=words.filter(w=>body.includes(w)||heading.includes(w));if(hits.length!==words.length)return;
 const score=hits.reduce((n,w)=>n+(heading.includes(w)?4:1),0);
 results.push({id:'result',page,section:b.id,zh:b.h||p.t?.[0],en:language==='en'?h||title:title,score});});});
 return results.sort((a,b)=>b.score-a.score).filter((x,i,a)=>a.findIndex(y=>y.page===x.page)===i).slice(0,3);
}
if(typeof module!=='undefined'&&module.exports){module.exports={answer,classify,topics,searchSite,detectLanguage};return;}
const root=document.createElement('div');root.id='treats-guide';document.body.appendChild(root);
let opened=false,history=[],context=null,language=null,pending=null,lastAnswerLanguage='zh-HK';
const lang=()=>typeof LANG!=='undefined'&&LANG==='en'?'en':'zh';
const txt=(zh,en)=>lang()==='en'?en:zh;
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-3 2v-10a9.5 9.5 0 0 1 19 0Z"/><path d="M6 10h8M6 14h5"/></svg>';
const SIMPLE_LABELS={"needs": "按需要寻找共融资源", "events": "最新活动与报名", "volunteer": "成为亲切义工", "scholarship": "奖学金", "potential": "亲切共融潜能奖学金", "leader": "亲切共融领袖奖学金", "donate": "捐款信息", "school": "学校共融教育", "training": "专业培训", "sports": "共融运动", "creative": "创意活动", "youth": "青年发展", "minority": "少数族裔青年服务", "reviews": "活动回顾", "documents": "文件与刊物", "contact": "联系亲切", "partner": "商界伙伴", "videos": "亲子游戏与视频", "about": "认识亲切"};
function linkNode(item,replyLanguage){const a=document.createElement('a');a.href='#'+item.page;a.textContent=((replyLanguage||lang())==='en'?item.en:replyLanguage==='zh-CN'?(SIMPLE_LABELS[item.id]||item.zh):item.zh)+' →';a.dataset.page=item.page;if(item.section)a.dataset.section=item.section;return a;}
function addMessage(who,text,links=[],replyLanguage){const row=document.createElement('div');row.className='guide-message '+who;if(replyLanguage)row.lang=replyLanguage;const p=document.createElement('p');p.textContent=text;row.appendChild(p);if(links.length){const nav=document.createElement('div');nav.className='guide-results';links.forEach(x=>nav.appendChild(linkNode(x,replyLanguage)));row.appendChild(nav);}root.querySelector('.guide-log').appendChild(row);}
function paint(){language=lang();root.innerHTML=`<button class="guide-launch" aria-controls="guide-panel" aria-expanded="${opened}" aria-label="${txt('開啟站內導覽助手','Open the site guide')}">${icon}<span>${txt('需要幫忙？','Need help?')}</span></button><section class="guide-panel" id="guide-panel" role="dialog" aria-modal="false" aria-labelledby="guide-title" ${opened?'':'hidden'}><header><div><strong id="guide-title">${txt('親切小幫手','TREATS Guide')}</strong><small>${txt('站內導覽 · 幫你找到需要的資訊','Site guide · Find your next step')}</small></div><button class="guide-close" aria-label="${txt('關閉聊天','Close chat')}">×</button></header><div class="guide-log" role="log" aria-live="polite" aria-relevant="additions" tabindex="0"></div><div class="guide-chips">${[['我想報名活動','Find an activity'],['我想做義工','Volunteer'],['找獎學金','Scholarships'],['聯絡親切','Contact TREATS']].map(x=>`<button type="button">${txt(...x)}</button>`).join('')}</div><form class="guide-form"><label class="guide-sr" for="guide-input">${txt('告訴我你想找甚麼','Tell me what you are looking for')}</label><input id="guide-input" type="text" maxlength="500" autocomplete="off" placeholder="${txt('例如：我想參加帆船活動','e.g. I want to join sailing')}" required><button type="submit" aria-label="${txt('傳送','Send')}">↑</button></form><div class="guide-note"><span>${txt('按網站內容提供導覽；不會提交表格或辦理報名。','Navigation from site content; does not submit forms or applications.')}</span><button class="guide-reset">${txt('重新開始','Start over')}</button></div></section>`;
 addMessage('assistant',txt('你好！我是親切的站內導覽小幫手。你想參加活動、做義工，還是尋找其他資訊？告訴我，我會指引你到相關頁面。','Hello! I’m the TREATS site guide. Tell me what you want to do—join an activity, volunteer, or find information—and I’ll point you to the relevant page.'));
 history.forEach(m=>{if(m.who==='user')addMessage('user',m.text);else{const a=m.response||respond(m.query,m.context);addMessage('assistant',a.text,a.links,a.language);}});
 root.querySelector('.guide-launch').onclick=()=>setOpen(!opened);
 root.querySelector('.guide-close').onclick=()=>setOpen(false);
 root.querySelector('.guide-form').onsubmit=e=>{e.preventDefault();submit(root.querySelector('input').value);};
 root.querySelectorAll('.guide-chips button').forEach(b=>b.onclick=()=>submit(b.textContent));
 root.querySelector('.guide-reset').onclick=()=>{history=[];context=null;lastAnswerLanguage='zh-HK';paint();root.querySelector('input').focus();};
 root.querySelector('.guide-log').onclick=e=>{const a=e.target.closest('a[data-page]');if(!a)return;e.preventDefault();pending={page:a.dataset.page,section:a.dataset.section};setOpen(false);if(location.hash==='#'+pending.page)finishNavigation();else location.hash=pending.page;};
 if(opened)scrollLog();
}
function setOpen(value){opened=value;if(value){paint();root.querySelector('input').focus();}else{root.querySelector('.guide-panel').hidden=true;root.querySelector('.guide-launch').setAttribute('aria-expanded','false');root.querySelector('.guide-launch').focus();}}
function scrollLog(){const el=root.querySelector('.guide-log');el.scrollTop=el.scrollHeight;}
function respond(query,ctx){const a=answer(query,ctx,lastAnswerLanguage);if(a.type==='search'&&typeof PAGES!=='undefined'){const results=searchSite(query,PAGES,a.language==='en'?'en':'zh',typeof trs==='function'?trs:x=>x);if(results.length){a.text=a.language==='en'?'I found these related pages. Choose one to open the relevant section:':a.language==='zh-HK'?'我喺網站搵到以下相關資料，撳連結就可以睇：':a.language==='zh-CN'?'我在网站中找到以下相关信息，点击即可查看：':'我在網站中找到以下相關內容，點選即可前往：';a.links=results;}}return a;}
function submit(value){const query=value.trim();if(!query)return;const prior=context,a=respond(query,context);history.push({who:'user',text:query},{who:'assistant',query,context:prior,response:a});if(a.context)context=a.context;lastAnswerLanguage=a.language;addMessage('user',query,[],a.language);addMessage('assistant',a.text,a.links,a.language);root.querySelector('input').value='';scrollLog();}
function finishNavigation(){if(!pending)return;const target=pending;pending=null;if(target.section){const el=document.getElementById(target.section);if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.setAttribute('tabindex','-1');el.focus({preventScroll:true});}}}
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){e.preventDefault();setOpen(false);}});
addEventListener('treats:page',()=>{if(language!==lang())paint();finishNavigation();});
paint();
})();
