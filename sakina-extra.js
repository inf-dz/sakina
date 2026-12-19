
(() => {
'use strict';
const $ = (s,r=document)=>r.querySelector(s);
const make=(tag,attrs={},...kids)=>{const e=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>{if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v)});kids.flat().forEach(k=>e.append(k));return e};
const key='sakina:';
const read=(k,d)=>{try{const v=localStorage.getItem(key+k);return v===null?d:JSON.parse(v)}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(key+k,JSON.stringify(v))}catch{}};
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const toast=m=>{const t=$('#toast');if(t){t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500)}};
const names=['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
const nav=$('.nav');
function addNav(id,label,emoji){const b=make('button',{role:'tab','data-extra':id,'aria-selected':'false',class:'extra-nav'},make('span',{class:'nav-emoji',text:emoji}),make('span',{text:label}));nav.append(b);b.addEventListener('click',()=>showExtra(id));}
function section(id){const s=make('section',{id:'extra-'+id,class:'extra-screen'});$('.app').append(s);return s}
const home=section('home'),calendar=section('calendar'),assistant=section('assistant');
addNav('home','يومي','☀️');addNav('calendar','التقويم','🗓️');addNav('assistant','مساعد','💡');
function showExtra(id){document.querySelectorAll('.tab').forEach(x=>x.hidden=true);document.querySelectorAll('.extra-screen').forEach(x=>x.classList.toggle('active',x.id==='extra-'+id));nav.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',String(x.dataset.extra===id)));nav.querySelectorAll('button[data-tab]').forEach(x=>x.setAttribute('aria-selected','false'));write('tab','extra:'+id);window.scrollTo(0,0);if(id==='home')renderHome();if(id==='calendar')renderCalendar();}
nav.addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b){document.querySelectorAll('.extra-screen').forEach(x=>x.classList.remove('active'));nav.querySelectorAll('[data-extra]').forEach(x=>x.setAttribute('aria-selected','false'));}});
const hijri=()=>{try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch{return 'التاريخ الهجري'}};
function nextRamadan(){const d=new Date();for(let i=0;i<500;i++){const x=new Date(d);x.setDate(x.getDate()+i);try{const p=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'}).formatToParts(x);const m=+(p.find(z=>z.type==='month')||{}).value,dd=+(p.find(z=>z.type==='day')||{}).value;if(m===9&&dd===1)return x}catch{}}return null}
function fastDays(){const a=[];for(let i=0;i<14;i++){const d=new Date();d.setDate(d.getDate()+i);if(d.getDay()===1||d.getDay()===4)a.push(d)}return a}
function fmtDate(d,opt={weekday:'long',day:'numeric',month:'long'}){return d.toLocaleDateString('ar',{...opt})}
const dailyTasks=[['quran','قراءة ورد من القرآن'],['morning','أذكار الصباح'],['evening','أذكار المساء'],['good','عمل خير أو صدقة']];
function taskState(){const v=read('dailyChallenge',{date:day(),done:[]});return v.date===day()?v:{date:day(),done:[]}}
function renderHome(){
 const d=taskState(),done=d.done.length,p=nextRamadan(),diff=p?Math.ceil((p-new Date())/86400000):'—';
 home.innerHTML='';
 home.append(make('div',{class:'extra-hero'},make('p',{text:hijri()}),make('h1',{text:'يومك مع سكينة'}),make('p',{text:'خطوات صغيرة تقرّبك إلى الله، يومًا بعد يوم.'})));
 const grid=make('div',{class:'extra-grid'});
 grid.append(make('div',{class:'extra-card'},make('h3',{text:'إنجاز اليوم'}),make('span',{class:'big',text:done+'/'+dailyTasks.length}),make('p',{text:'مهام يومية مكتملة'})));
 grid.append(make('div',{class:'extra-card'},make('h3',{text:'رمضان القادم'}),make('span',{class:'big',text:diff+' يوم'}),make('p',{text:p?fmtDate(p):'جارٍ الحساب'})));
 grid.append(make('div',{class:'extra-card'},make('h3',{text:'التاريخ الميلادي'}),make('span',{class:'big',text:new Date().getDate()}),make('p',{text:fmtDate(new Date(),{month:'long',year:'numeric'})})));
 const f=fastDays()[0];grid.append(make('div',{class:'extra-card'},make('h3',{text:'الصيام القادم'}),make('span',{class:'big',text:f?fmtDate(f,{weekday:'long'}):'—'}),make('p',{text:f?fmtDate(f,{day:'numeric',month:'long'}):'الاثنين أو الخميس'})));
 home.append(grid,make('h2',{text:'وردك اليوم'}));
 const bar=make('div',{class:'extra-progress'},make('i',{style:'width:'+(done/dailyTasks.length*100)+'%'}));home.append(bar);
 const list=make('div',{class:'extra-list'});
 dailyTasks.forEach(([id,label])=>{const on=d.done.includes(id),cb=make('input',{type:'checkbox'});cb.checked=on;cb.addEventListener('change',()=>{const x=taskState();x.done=cb.checked?[...x.done,id]:x.done.filter(z=>z!==id);write('dailyChallenge',x);renderHome()});list.append(make('label',{class:'extra-task'+(on?' done':'')},cb,make('span',{text:label})))});
 home.append(list,make('h2',{text:'إنجازاتك'}));const tracker=read('tracker',{}),today=day(),prayers=['fajr','dhuhr','asr','maghrib','isha'];let streak=0;for(let i=0;i<30;i++){const d=new Date();d.setDate(d.getDate()-i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(prayers.every(x=>(tracker[k]||[]).includes(x)))streak++;else if(i>0)break;}const badges=make('div',{class:'extra-grid'});badges.append(make('div',{class:'extra-card'},make('span',{class:'big',text:String(streak)}),make('h3',{text:'أيام المحافظة على الصلوات'}),make('p',{text:'سلسلة الأيام المكتملة'})),make('div',{class:'extra-card'},make('span',{class:'big',text:done===dailyTasks.length?'🏅':'🌱'}),make('h3',{text:done===dailyTasks.length?'أكملت ورد اليوم':'خطوة اليوم'}),make('p',{text:'واصل ولو بالقليل'})));home.append(badges,make('h2',{text:'الوصول السريع'}));
 const actions=make('div',{class:'extra-grid'});
 [['الصلاة','الصلاة','tab-prayer'],['القرآن','القرآن','tab-quran'],['الأذكار','الأذكار','tab-adhkar'],['عباداتي','عباداتي','tab-tracker'],['المسبحة','المسبحة','tab-tasbeeh']].forEach(([label,txt,id])=>{const b=make('button',{class:'extra-card',onclick:()=>{const t=document.getElementById(id);const navb=document.querySelector('[data-tab="'+id.replace('tab-','')+'"]');if(navb)navb.click();}} ,make('h3',{text:label}),make('p',{text:'افتح القسم'}));actions.append(b)});
 home.append(actions,make('h2',{text:'التنبيهات والنسخ الاحتياطي'}));
 const controls=make('div',{class:'extra-actions'});
 controls.append(make('button',{class:'btn',text:'تفعيل تنبيهات الصلاة',onclick:enablePrayerNotices}),make('button',{class:'btn ghost',text:'تصدير بياناتي',onclick:exportData}),make('button',{class:'btn ghost',text:'استيراد نسخة',onclick:importData}));
 home.append(controls,make('p',{class:'extra-muted',text:'التنبيهات المحلية تعمل عندما يكون التطبيق مفتوحًا أو مسموحًا له بالعمل في الخلفية؛ الإشعارات المضمونة والتذكير والتطبيق مغلق يحتاجان خادم Push.'}));
}
function renderCalendar(){
 calendar.innerHTML='';
 calendar.append(make('div',{class:'extra-hero'},make('p',{text:'تقويم سكينة'}),make('h1',{text:hijri()}),make('p',{text:fmtDate(new Date(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})})));
 const r=nextRamadan(),days=r?Math.ceil((r-new Date())/86400000):'—';
 calendar.append(make('div',{class:'extra-card'},make('h3',{text:'الاستعداد لرمضان'}),make('span',{class:'big',text:days+' يوم'}),make('p',{text:r?'موعد تقديري حسب التقويم الهجري أم القرى؛ قد يختلف حسب رؤية الهلال.':'تعذّر حساب الموعد.'})));
 calendar.append(make('h2',{text:'أيام الصيام المستحبة القادمة'}));
 fastDays().slice(0,6).forEach(d=>calendar.append(make('div',{class:'extra-task'},make('span',{class:'extra-chip',text:d.getDay()===1?'الاثنين':'الخميس'}),make('span',{text:fmtDate(d,{weekday:'long',day:'numeric',month:'long'})}))));
 calendar.append(make('h2',{text:'مناسبات وأعمال'}),make('div',{class:'extra-card'},make('p',{text:'تابع الأيام البيض (13 و14 و15 هجريًا)، ويوم عرفة، وعاشوراء، والأشهر الحرم. التواريخ الهجرية المعروضة تقديرية وقد تتغير بالرؤية الشرعية.'})));calendar.append(make('h2',{text:'استعدادك لرمضان'}));const prep=read('ramadanPrep',{date:day(),done:[]});const prepTasks=[['quran','خطة ورد القرآن'],['charity','خطة الصدقة'],['prayer','المحافظة على الصلاة'],['dua','تجهيز قائمة الدعاء']];const prepList=make('div',{class:'extra-list'});prepTasks.forEach(([id,label])=>{const cb=make('input',{type:'checkbox'});cb.checked=prep.done.includes(id);cb.addEventListener('change',()=>{const v=read('ramadanPrep',{date:day(),done:[]});v.done=cb.checked?[...v.done,id]:v.done.filter(x=>x!==id);write('ramadanPrep',v)});prepList.append(make('label',{class:'extra-task'},cb,make('span',{text:label})))});calendar.append(prepList,make('p',{class:'extra-muted',text:'قائمة استعداد قابلة للتأشير؛ عدّلها حسب برنامجك وقدرتك.'}));
 const actions=make('div',{class:'extra-actions'});actions.append(make('button',{class:'btn ghost',text:'تحديث التقويم',onclick:renderCalendar}));calendar.append(actions);
}
const faq=[
 {q:['الوضوء','وضوء'],a:'لأحكام الوضوء وتفاصيل نواقضه، راجع مصدرًا فقهيًا موثوقًا بحسب المذهب أو الجهة العلمية التي تثق بها. هذه النسخة لا تصدر فتاوى.'},
 {q:['الصلاة','قضاء'],a:'حافظ على الصلوات في أوقاتها، واضبط طريقة حساب المواقيت والمدينة من قسم الصلاة. مسائل القضاء والتفاصيل الفقهية يُرجع فيها إلى أهل العلم.'},
 {q:['القرآن','ختمة','ورد'],a:'اختر وردًا يناسب وقتك، ولو صفحة يوميًا، وثبّت وقتًا للقراءة. يمكنك حفظ موضع القراءة من قسم القرآن ومتابعة إنجاز الورد في عباداتي.'},
 {q:['الصيام','الاثنين','الخميس'],a:'من صيام التطوع صيام الاثنين والخميس، والأيام البيض من كل شهر قمري. تأكد من التاريخ المحلي ورؤية الهلال عند ارتباط الأمر بمناسبة شرعية.'},
 {q:['الزكاة','صدقة'],a:'الصدقة باب خير، أما حساب الزكاة وأنصبتها وشروط وجوبها فيختلف بحسب نوع المال والحال؛ استخدم جهة زكاة موثوقة أو اسأل عالمًا مختصًا.'},
 {q:['مصدر','حديث','صحيح'],a:'تحقق من تخريج الحديث ودرجته من كتب السنة أو قواعد بيانات موثوقة، ولا تعتمد على منشورات مجهولة المصدر.'}
];
function renderAssistant(){
 assistant.innerHTML='';
 assistant.append(make('div',{class:'extra-hero'},make('p',{text:'مساعد سكينة'}),make('h1',{text:'اسأل وتعلّم'}),make('p',{text:'إجابات إرشادية مختصرة تساعدك في الوصول للمعلومة.'})));
 const input=make('input',{class:'extra-input',placeholder:'اكتب سؤالك هنا…',id:'sakinaQuestion'});
 const go=make('button',{class:'btn',text:'ابحث عن إجابة',onclick:answerQuestion});
 assistant.append(input,make('div',{class:'extra-actions'},go));
 const quick=make('div',{class:'extra-actions'});
 ['كيف أنظم ورد القرآن؟','ما الأيام المستحب صيامها؟','كيف أتحقق من صحة الحديث؟'].forEach(q=>quick.append(make('button',{class:'chip',text:q,onclick:()=>{input.value=q;answerQuestion()}})));
 assistant.append(quick,make('div',{id:'sakinaAnswer',class:'extra-answer',text:'اكتب سؤالك أو اختر أحد الأسئلة المقترحة.'}),make('p',{class:'extra-muted',text:'تنبيه: هذا مساعد إرشادي محلي وليس نموذج ذكاء اصطناعي ولا جهة إفتاء. لا يقدّم أحكامًا شرعية شخصية. تشغيل مساعد AI حقيقي يتطلب خدمة خلفية آمنة ومفتاح API لا يُحفظ داخل التطبيق.'}));
}
function answerQuestion(){const q=($('#sakinaQuestion')||{}).value||'';const n=q.toLowerCase();const found=faq.find(x=>x.q.some(k=>n.includes(k)));$('#sakinaAnswer').textContent=found?found.a:'لم أجد إجابة موثوقة لهذا السؤال في قاعدة المساعدة الحالية. جرّب سؤالًا عن تنظيم الورد أو الصيام أو مصادر الأحاديث، أو ارجع إلى عالم موثوق للمسائل الشرعية.';}
function exportData(){const data={app:'Sakina',version:2,exportedAt:new Date().toISOString(),storage:{}};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(key))data.storage[k]=localStorage.getItem(k)}const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=make('a',{href:URL.createObjectURL(blob),download:'sakina-backup-'+day()+'.json'});a.click();URL.revokeObjectURL(a.href);toast('تم تجهيز النسخة الاحتياطية');}
function importData(){const f=make('input',{type:'file',accept:'application/json',hidden:'true'});f.addEventListener('change',async()=>{try{const data=JSON.parse(await f.files[0].text());if(!data.storage||!confirm('سيتم استبدال البيانات المحلية الموجودة بالنسخة المختارة. هل تريد المتابعة؟'))return;Object.entries(data.storage).forEach(([k,v])=>{if(k.startsWith(key))localStorage.setItem(k,v)});toast('تم استيراد البيانات. أعد تحميل التطبيق.');setTimeout(()=>location.reload(),900)}catch{toast('ملف النسخة غير صالح')}});document.body.append(f);f.click();}
function cityCoords(){const p=read('psettings',{loc:'khartoum',method:5});const cities={khartoum:[15.5007,32.5599],omdurman:[15.6445,32.4777],bahri:[15.6333,32.5333],portsudan:[19.6158,37.2164],madani:[14.4012,33.5199],kassala:[15.45,36.4],obeid:[13.1833,30.2167],nyala:[12.0489,24.8807]};return {p,c:cities[p.loc]||cities.khartoum};}
async function enablePrayerNotices(){if(!('Notification'in window)){toast('المتصفح لا يدعم الإشعارات');return}const permission=await Notification.requestPermission();if(permission!=='granted'){toast('لم يتم السماح بالإشعارات');return}write('prayerNotices',true);toast('تم تفعيل التنبيهات أثناء تشغيل التطبيق');schedulePrayerNotices();}
let noticeTimer;
async function schedulePrayerNotices(){clearInterval(noticeTimer);if(!read('prayerNotices',false)||!('Notification'in window)||Notification.permission!=='granted')return;const {p,c}=cityCoords();async function check(){try{const d=new Date(),date=String(d.getDate()).padStart(2,'0')+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+d.getFullYear();let cached=read('prayerNoticeTimes',null);if(!cached||cached.date!==date){const url='https://api.aladhan.com/v1/timings/'+date+'?latitude='+c[0]+'&longitude='+c[1]+'&method='+(p.method||5);const res=await fetch(url);if(!res.ok)return;const j=await res.json();cached={date,timings:j.data.timings};write('prayerNoticeTimes',cached)}const map={Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};Object.entries(map).forEach(([k,label])=>{const time=(cached.timings[k]||'').slice(0,5);if(time===String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')){const id='notice:'+date+':'+k;if(!read(id,false)){new Notification('حان وقت صلاة '+label,{body:'حيّ على الصلاة — سكينة'});write(id,true)}}})}catch{}}await check();noticeTimer=setInterval(check,60000);}
function addQuranTools(){
 const head=$('#qReader .reader-head');if(!head||$('#sakinaQuranTools'))return;
 const tools=make('div',{id:'sakinaQuranTools',class:'extra-quran-tools'});
 const reciter=make('select',{id:'sakinaReciter',class:'extra-input','aria-label':'اختيار القارئ'});[['ar.alafasy','مشاري العفاسي'],['ar.abdulbasitmurattal','عبد الباسط عبد الصمد'],['ar.husary','محمود خليل الحصري'],['ar.minshawi','محمد صديق المنشاوي'],['ar.abdurrahmaansudais','عبد الرحمن السديس']].forEach(([v,n])=>reciter.append(make('option',{value:v,text:n})));tools.append(reciter,make('button',{class:'btn small',text:'▶ استماع للسورة',onclick:playSurah}),make('button',{class:'btn ghost small',text:'التفسير والترجمة',onclick:showTafsir}));
 head.after(tools);
 const detail=make('div',{id:'sakinaQuranDetail',class:'extra-quran-detail',hidden:true});tools.after(detail);
}
let audioQueue=[],audioIndex=0,audio=null,currentSurah=1,selectedAyah=1,editionCache={};
async function loadAudio(n){const edition=$('#sakinaReciter')?.value||'ar.alafasy';const r=await fetch('https://api.alquran.cloud/v1/surah/'+n+'/'+edition);if(!r.ok)throw Error();const j=await r.json();return (j.data.ayahs||[]).map(a=>a.audio).filter(Boolean);}
async function playSurah(){try{addQuranTools();toast('جارٍ تجهيز التلاوة…');audioQueue=await loadAudio(currentSurah);audioIndex=0;if(!audioQueue.length)throw Error();if(!audio){audio=new Audio();audio.addEventListener('ended',()=>{audioIndex++;if(audioIndex<audioQueue.length){audio.src=audioQueue[audioIndex];audio.play().catch(()=>toast('اضغط تشغيل للسماح بالصوت'))}else toast('انتهت السورة')})}audio.src=audioQueue[0];await audio.play();toast('بدأ تشغيل سورة '+names[currentSurah-1])}catch{toast('تعذّر تحميل التلاوة؛ تحقق من الإنترنت')}}
async function showTafsir(){try{addQuranTools();const box=$('#sakinaQuranDetail');box.hidden=false;box.textContent='جارٍ تحميل التفسير والترجمة…';if(!editionCache[currentSurah]){const r=await fetch('https://api.alquran.cloud/v1/surah/'+currentSurah+'/editions/ar.muyassar,en.sahih');if(!r.ok)throw Error();const j=await r.json();editionCache[currentSurah]=j.data||[]}const [tafsir,translation]=editionCache[currentSurah];const t=(tafsir?.ayahs||[]).find(a=>a.numberInSurah===selectedAyah)?.text||'التفسير غير متاح لهذه الآية.';const en=(translation?.ayahs||[]).find(a=>a.numberInSurah===selectedAyah)?.text||'Translation unavailable.';box.innerHTML='';box.append(make('h3',{text:'الآية '+selectedAyah+' — سورة '+names[currentSurah-1]}),make('p',{text:'التفسير الميسّر: '+t}),make('hr'),make('p',{text:'English meaning: '+en}),make('p',{class:'extra-muted',text:'التفسير الميسّر ترجمة معاني إنجليزية من إصدار API خارجي؛ راجع المصحف وكتب التفسير المعتمدة.'}))}catch{const b=$('#sakinaQuranDetail');if(b){b.hidden=false;b.textContent='تعذّر تحميل التفسير والترجمة. حاول مرة أخرى عند توفر الإنترنت.'}}}
const readerObserver=new MutationObserver(()=>{if(!$('#qReader')?.hidden)addQuranTools()});if($('#rName'))readerObserver.observe($('#rName'),{childList:true,characterData:true,subtree:true});
$('#surahList')?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const ix=[...$('#surahList').querySelectorAll('button')].indexOf(b);const filtered=names.map((n,i)=>i+1).filter(n=>{const q=($('#qSearch')?.value||'').trim();return !q||names[n-1].includes(q)||String(n)===q});currentSurah=filtered[ix]||1;selectedAyah=1;});
$('#qResume')?.addEventListener('click',()=>{const l=read('qlast',null);if(l){currentSurah=l.s;selectedAyah=l.a}});
$('#qResults')?.addEventListener('click',e=>{const b=e.target.closest('button.result');if(!b)return;const txt=b.querySelector('.r-ref')?.textContent||'';const m=txt.match(/سورة\s+(.+?)،\s*آية\s*(\d+)/);if(m){currentSurah=names.indexOf(m[1])+1;selectedAyah=+m[2]}});
$('#rPrev')?.addEventListener('click',()=>{currentSurah=Math.max(1,currentSurah-1);selectedAyah=1});
$('#rNext')?.addEventListener('click',()=>{currentSurah=Math.min(114,currentSurah+1);selectedAyah=1});
$('#rBody')?.addEventListener('click',e=>{const a=e.target.closest('.ayah');if(a){selectedAyah=+a.dataset.n;addQuranTools()}});
if(read('prayerNotices',false))schedulePrayerNotices();
renderAssistant();
const storedTab=read('tab','prayer');if(!read('homeIntroSeen',false)){write('homeIntroSeen',true);showExtra('home')}else if(storedTab.startsWith('extra:'))showExtra(storedTab.slice(6));
})();
