'use strict';
const P={car:'<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><path d="M3 12h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
fuel:'<path d="M4 21V4h10v17M3 21h12M4 10h10M14 8h3l2 2v7a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 18l3 3 6.5-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.8-.7-.7-2.8z"/>',
doc:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h8"/>',warn:'<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18v.5"/>',
ok:'<path d="m4 12 5 5L20 6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',spk:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6"/>',
cam:'<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="4"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
back:'<path d="m9 5 7 7-7 7"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
drop:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
home:'<path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10"/>',
bat:'<path d="M3 8h18v11H3zM7 8V5h3v3M14 8V5h3v3M7 13h3M14 13h3M15.5 11.5v3"/>'};
const ic=n=>`<svg aria-hidden="true" viewBox="0 0 24 24">${P[n]}</svg>`;
const G='var(--g)',RED='var(--red)',AMB='var(--amb)',BLUE='var(--blue)';
const N=window.Native; /* پل اندروید؛ در مرورگر وجود ندارد */
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fa=n=>Number(n).toLocaleString('fa-IR');
const latin=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const num=id=>{const v=latin(document.getElementById(id).value).replace(/[^\d]/g,'');return v?Number(v):NaN};
const val=id=>document.getElementById(id).value.trim();
const DAY=864e5;
const iso=d=>new Date(Date.now()+d*DAY).toISOString().slice(0,10);
const jdate=s=>new Intl.DateTimeFormat('fa-IR-u-ca-persian',{dateStyle:'medium'}).format(new Date(s+'T12:00:00'));
const daysTo=s=>Math.round((new Date(s+'T12:00:00')-new Date(iso(0)+'T12:00:00'))/DAY);
const addMonths=(s,m)=>{const d=new Date(s+'T12:00:00');d.setMonth(d.getMonth()+m);return d.toISOString().slice(0,10)};

const PARTS={oil:['روغن موتور','drop',5000,6],brake:['لنت ترمز','disc',30000,24],tire:['لاستیک‌ها','disc',50000,48],bat:['باتری','bat',60000,24],belt:['تسمه تایم','tool',60000,48],fluid:['فیلترها و مایعات','drop',10000,12]};
function newVehicle(id,name,plate,km,driver,used){
  const parts={};
  for(const k in PARTS){const [, ,everyKm,everyMonths]=PARTS[k];const u=(used&&used[k])??1000;
    parts[k]={everyKm,everyMonths,r1:1000,r2:500,lastKm:km-u,lastDate:iso(-60),sent:0}}
  return {id,name,plate,km,driver,status:'free',ins:iso(200),insp:iso(200),parts};
}
function seed(){
  const d={v:1,role:null,next:100,
  drivers:[{id:1,name:'راننده نمونه',phone:'09120000001',license:iso(400)},{id:2,name:'راننده دوم',phone:'09120000002',license:iso(20)}],
  vehicles:[newVehicle(1,'وانت دوکابین','۱۲ ب ۳۴۵ (نمونه)',84500,1,{oil:4500,brake:30200}),newVehicle(2,'سواری اداری','۶۷ ج ۸۹۰ (نمونه)',41000,2)],
  requests:[],expenses:[],fines:[{id:3,vehicle:1,driver:1,title:'جریمه سرعت',amount:500000,date:iso(-12),paid:false}],accidents:[],checks:[],docs:[],notes:[]};
  d.vehicles[0].ins=iso(20);d.vehicles[0].insp=iso(-5);
  d.requests.push({id:1,who:'کارشناس نمونه',dest:'پاسگاه',place:'پاسگاه محیط‌بانی',day:iso(0),time:'صبح',count:'۲',status:'approved',vehicle:1,driver:1},
    {id:2,who:'همکار نمونه',dest:'منطقه',place:'منطقه حفاظت‌شده',day:iso(1),time:'ظهر',count:'۳',status:'pending'});
  return d;
}
let db;
try{db=JSON.parse(localStorage.getItem('fleet'))}catch(e){}
if(!db||db.v!==1)db=seed();
function save(){try{localStorage.setItem('fleet',JSON.stringify(db))}catch(e){toast('حافظه پر است؛ اطلاعات ذخیره نشد')}}
const veh=id=>db.vehicles.find(v=>v.id===+id), drv=id=>db.drivers.find(d=>d.id===+id);
const ME=1; /* راننده واردشده در دمو */
const myVehicle=()=>db.vehicles.find(v=>v.driver===ME);
const uid=()=>db.next++;
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.style.display='block';clearTimeout(e.t);e.t=setTimeout(()=>e.style.display='none',3200)}

/* مرحله: 0 خوب، 1 یادآوری اول، 2 یادآوری دوم، 3 موعد، 4 گذشته */
function partState(v,k){
  const p=v.parts[k],km=p.lastKm+p.everyKm-v.km,date=addMonths(p.lastDate,p.everyMonths),days=daysTo(date);
  const s=(km<0||days<0)?4:(km===0||days===0)?3:(km<=p.r2||days<=7)?2:(km<=p.r1||days<=30)?1:0;
  const byDate=days<=30&&km>p.r1;
  const text=byDate?(days<0?`${fa(-days)} روز گذشته`:days===0?'امروز موعد است':`${fa(days)} روز مانده`)
    :(km<0?`${fa(-km)} کیلومتر گذشته`:km===0?'امروز موعد است':`${fa(km)} کیلومتر مانده`);
  return {s,km,days,date,text,tag:['خوب','یادآوری','نزدیک','موعد','گذشته'][s],c:[G,BLUE,AMB,RED,RED][s]};
}
function notify(text,key){
  if(key&&db.notes.some(n=>n.key===key))return;
  db.notes.unshift({id:uid(),text,date:iso(0),key});db.notes=db.notes.slice(0,60);
  if(N)N.notify('خودرو و راننده',text);
}
function checkReminders(){
  for(const v of db.vehicles){
    for(const k in PARTS){const st=partState(v,k),p=v.parts[k];
      if(st.s>p.sent||(st.s===4)){notify(`${v.name}: ${PARTS[k][0]}، ${st.text}`,st.s===4?`${v.id}-${k}-${iso(0)}`:`${v.id}-${k}-${p.lastKm}-${st.s}`);p.sent=st.s}}
    for(const [f,t] of [['ins','بیمه'],['insp','معاینه فنی']]){const d=daysTo(v[f]);
      if(d<=30)notify(`${v.name}: ${t} ${d<0?'تمام شده':fa(d)+' روز مانده'}`,`${v.id}-${f}-${v[f]}-${d<0?2:d<=7?1:0}`)}
  }
  save();
}

/* ---------- اجزای صفحه ---------- */
let stack=[{s:'login'}],form={},acts=[];
const act=f=>`data-a="${acts.push(f)-1}"`;
const btn=(t,i,f,c,o)=>`<button type="button" class="btn${o?' o':''}" style="--c:${c||G}" ${act(f)}>${ic(i)}<span>${t}</span></button>`;
const SOFT={'var(--g)':'var(--g-s)','var(--blue)':'var(--blue-s)','var(--amb)':'var(--amb-s)','var(--red)':'var(--red-s)'};
const tone=c=>`--c:${c};--s:${SOFT[c]||'#EEF0EB'}`;
const ico=(i,c)=>`<span class="ico" style="${tone(c||G)}">${ic(i)}</span>`;
const tile=(t,i,f,c,on)=>`<button type="button" class="tile" style="${tone(c||G)}" ${on===undefined?'':`aria-pressed="${on}"`} ${act(f)}>${ico(i,c||G)}<span>${t}</span></button>`;
const grid=(x,n)=>`<div class="grid" style="--n:${n||2}">${x}</div>`;
const row=(i,a,b,c,tag,pct)=>`<div class="row">${ico(i,c||G)}<div class="t"><b>${a}</b>${b?`<small>${b}</small>`:''}${pct===undefined?'':`<div class="bar" style="${tone(c)}"><i style="width:${pct}%"></i></div>`}</div>${tag?`<span class="tag" style="${tone(c||G)}">${tag}</span>`:''}</div>`;
const card=x=>`<div class="card">${x}</div>`;
const list=x=>x?`<div class="list">${x}</div>`:'';
const item=(x,f)=>`<button type="button" ${act(f)}>${x}</button>`;
const link=(x,f)=>`<button type="button" class="card" ${act(f)}>${x}</button>`;
const field=(id,l,v,type)=>`<label for="${id}">${l}</label><input id="${id}" value="${esc(v)}" ${type==='text'?'':'inputmode="numeric"'} data-k="${id}">`;
const chips=(key,list)=>grid(list.map(o=>`<button type="button" class="chip" aria-pressed="${form[key]===o}" ${act(()=>{form[key]=o;render()})}>${o}</button>`).join(''),list.length);
const photo=(key,label)=>(form[key]?`<img class="ph" alt="عکس گرفته‌شده" src="${form[key]}">`:'')+btn(form[key]?'عکس دوباره':label,'cam',()=>takePhoto(key),BLUE,true);
const empty=t=>`<p class="mut">${t}</p>`;
function go(s,p){form={};stack.push(Object.assign({s},p));render();scrollTo(0,0)}
function back(){if(stack.length<2)return false;form={};stack.pop();render();return true}
window.appBack=back;
function home(){form={};stack=[{s:'login'},{s:'home'}];render();scrollTo(0,0)}
function done(t){save();checkReminders();toast(t);back()}
function takePhoto(key){
  if(N){N.takePhoto(key);return}
  const i=document.createElement('input');i.type='file';i.accept='image/*';
  i.onchange=()=>{const img=new Image(),u=URL.createObjectURL(i.files[0]);img.onload=()=>{const c=document.createElement('canvas'),r=Math.min(1,320/img.width);c.width=img.width*r;c.height=img.height*r;c.getContext('2d').drawImage(img,0,0,c.width,c.height);window.onPhoto(key,c.toDataURL('image/jpeg',.7));URL.revokeObjectURL(u)};img.src=u};
  i.click();
}
window.onPhoto=(key,data)=>{form[key]=data;render()};
window.onSpeech=(key,text)=>{form[key]=text;render()};
function listen(key){if(N)N.listen(key);else toast('تشخیص گفتار فقط روی گوشی کار می‌کند')}
const voice=(key,label)=>btn(label,'mic',()=>listen(key),G,true)+`<input id="${key}" data-k="${key}" aria-label="${label}" placeholder="یا بنویسید" value="${esc(form[key])}">`;
function speak(){
  const t=document.querySelector('header h1').textContent+'. '+document.querySelector('main').innerText;
  if(N)N.speak(t);else if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang='fa-IR';speechSynthesis.speak(u)}
}
function call(n){if(N)N.dial(n);else location.href='tel:'+n}

/* ---------- صفحه‌ها ---------- */
const STATUS={pending:['منتظر تأیید',AMB],approved:['تأیید شد',G],started:['در راه',BLUE],done:['انجام شد',G],rejected:['رد شد',RED],cancelled:['لغو شد',RED]};
const ROLES={driver:'راننده',staff:'کارمند',manager:'مدیر',fleet:'مسئول نقلیه'};
const reqLine=r=>row('car',esc(r.place),`${esc(r.who)}، ${jdate(r.day)}، ${r.time}، ${r.count} نفر`,STATUS[r.status][1],STATUS[r.status][0]);
function docState(label,date){const d=daysTo(date);return card(row('doc',label,d<0?'تاریخ گذشته: '+jdate(date):'تا '+jdate(date),d<0?RED:d<=30?AMB:G,d<0?'تمام شده':d<=30?'نزدیک':'درست'))}
const busy=(f,id,r)=>db.requests.some(o=>o!==r&&o[f]===id&&(o.status==='started'||(o.status==='approved'&&o.day===r.day&&o.time===r.time)));

const S={
login:()=>['','',
  `<div class="welcome">${ico('car')}<h3>خودرو و راننده</h3><p>سامانه خودروهای اداره حفاظت محیط زیست</p></div>`
  +'<h2>با چه نقشی وارد می‌شوید؟</h2>'+list([['driver','راننده','مأموریت‌ها و ماشین من','car',G],['staff','کارمند','درخواست خودرو','user',BLUE],['manager','مدیر','تأیید درخواست‌ها و هشدارها','ok',AMB],['fleet','مسئول نقلیه','خودروها، رانندگان و تعمیرات','tool',RED]]
    .map(([k,t,d,i,c])=>item(row(i,t,d,c),()=>{db.role=k;save();home()})).join(''))
  +empty('نسخه دمو. ورود پیامکی در نسخه اصلی اضافه می‌شود.')
  +btn('شروع دوباره دمو','x',()=>{if(confirm('همه اطلاعات دمو پاک شود؟')){db=seed();save();checkReminders();render();toast('دمو از نو شروع شد')}},RED,true)],

home(){
  const r=db.role;
  if(r==='driver'){const v=myVehicle(),m=db.requests.filter(q=>q.driver===ME&&['approved','started'].includes(q.status)),q=m.find(x=>x.status==='started')||m[0];
    const hero=q?`<div class="hero"><div><div class="k">${q.status==='started'?'در حال مأموریت':'مأموریت بعدی'}</div><h3>${esc(q.place)}</h3><p>${jdate(q.day)}، ${q.time}، ${q.count} نفر همراه</p></div>${btn(q.status==='started'?'پایان مأموریت':'دیدن و شروع','car',()=>go('mission',{id:q.id}))}</div>`
      :'<div class="hero"><div><div class="k">امروز</div><h3>مأموریتی ندارید</h3></div></div>';
    let car='';
    if(v){const sts=Object.keys(PARTS).map(k=>({k,st:partState(v,k)})),worst=[...sts].sort((a,b)=>b.st.s-a.st.s)[0];
      car=`<button type="button" class="card car" ${act(()=>go('health',{id:v.id}))}><div class="between"><b>${esc(v.name)}</b><span class="plate">${esc(v.plate.replace(' (نمونه)',''))}</span></div><div class="km">${fa(v.km)}<small>کیلومتر</small></div><div class="segs">${sts.map(x=>`<i style="--c:${x.st.c}"></i>`).join('')}</div>${worst.st.s?row(PARTS[worst.k][1],PARTS[worst.k][0],worst.st.text,worst.st.c,worst.st.tag):row('ok','همه قطعات خوب است','')}</button>`}
    return ['سلام، '+esc(drv(ME).name),jdate(iso(0)),hero
      +m.filter(x=>x!==q).map(x=>list(item(reqLine(x),()=>go('mission',{id:x.id})))).join('')+car+'<h2>ثبت کنید</h2>'
      +grid(tile('سوخت','fuel',()=>go('expense',{type:'سوخت'}),BLUE)+tile('خرابی','tool',()=>go('expense',{type:'تعمیر'}),AMB)+tile('بازدید','ok',()=>go('check',{id:v&&v.id})),3)
      +btn('تصادف یا اتفاق فوری','phone',()=>go('accident'),RED)]}
  if(r==='staff')return ['کارمند',jdate(iso(0)),`<div class="hero"><div><div class="k">برای مأموریت اداری</div><h3>خودرو لازم دارید؟</h3></div>${btn('درخواست خودرو جدید','car',()=>go('request'))}</div><h2>درخواست‌های من</h2>`
    +(db.requests.map(q=>card(reqLine(q)+(['pending','approved'].includes(q.status)?btn('لغو','x',()=>{if(confirm('درخواست لغو شود؟')){q.status='cancelled';notify('درخواست لغو شد: '+q.place);save();render()}},RED,true):''))).reverse().join('')||empty('درخواستی نیست'))];
  const pend=db.requests.filter(q=>q.status==='pending');
  const alerts=[];db.vehicles.forEach(v=>Object.keys(PARTS).forEach(k=>{const st=partState(v,k);if(st.s)alerts.push({v,k,st})}));
  alerts.sort((a,b)=>b.st.s-a.st.s);
  const count=s=>db.vehicles.filter(v=>v.status===s).length;
  return [r==='manager'?'مدیر':'مسئول نقلیه',jdate(iso(0)),
    `<div class="hero"><div class="k">وضعیت ناوگان</div><div class="stats">${[['free','آماده'],['mission','در مأموریت'],['repair','تعمیرگاه']].map(([s,t])=>`<div><b>${fa(count(s))}</b><span>${t}</span></div>`).join('')}</div></div>`
    +(pend.length?'<h2>منتظر تأیید شما</h2>'+list(pend.map(q=>item(reqLine(q),()=>go('approve',{id:q.id}))).join('')):'')
    +'<h2>نیاز به رسیدگی</h2>'+(list(alerts.map(a=>item(row(PARTS[a.k][1],PARTS[a.k][0]+'، '+esc(a.v.name),a.st.text,a.st.c,a.st.tag),()=>go('part',{id:a.v.id,k:a.k}))).join(''))||empty('همه چیز خوب است'))];
},

notes:()=>['اعلان‌ها','',db.notes.map(n=>card(row('bell',esc(n.text),jdate(n.date),BLUE))).join('')||empty('اعلانی نیست')],

mission(p){
  const q=db.requests.find(x=>x.id===p.id),v=veh(q.vehicle),started=q.status==='started';
  if(!['approved','started'].includes(q.status))return ['مأموریت','',card(reqLine(q))];
  return ['مأموریت من',esc(q.place),card(reqLine(q)+row('car',esc(v.name),esc(v.plate)))
    +photo('pic','عکس کیلومترشمار')+field('km',started?'کیلومتر پایان':'کیلومتر شروع',form.km||'')
    +empty('کیلومتر قبلی: '+fa(v.km))
    +btn(started?'پایان مأموریت':'شروع حرکت','ok',()=>{
      const km=num('km');if(!(km>=v.km))return toast('کیلومتر را درست وارد کنید (کمتر از قبلی نباشد)');
      if(km-v.km>2000&&!confirm('عدد خیلی بزرگ است. درست است؟'))return;
      if(!started&&v.status!=='free')return toast('این خودرو آماده نیست');
      v.km=km;
      if(started){q.status='done';q.endKm=km;v.status='free';notify('مأموریت تمام شد: '+q.place)}else{q.status='started';q.startKm=km;v.status='mission';notify('حرکت کرد: '+q.place)}
      done(started?'مأموریت ثبت شد':'سفر به خیر');
    })
    +(started?'':btn('نمی‌توانم بروم','x',()=>{q.status='pending';delete q.driver;delete q.vehicle;notify('راننده نمی‌تواند برود: '+q.place);done('به مدیر خبر داده شد')},RED,true))];
},

request(){
  form.dest=form.dest||'پاسگاه';form.day=form.day||'امروز';form.time=form.time||'صبح';form.count=form.count||'۱';
  return ['درخواست خودرو','برای کارمندان','<h2>کجا می‌روید؟</h2>'+chips('dest',['پاسگاه','منطقه','شهر'])+voice('place','نام محل را بگویید')
    +'<h2>چه روزی؟</h2>'+chips('day',['امروز','فردا','پس‌فردا'])+'<h2>چه ساعتی؟</h2>'+chips('time',['صبح','ظهر','عصر'])+'<h2>چند نفر؟</h2>'+chips('count',['۱','۲','۳','۴+'])
    +btn('ارسال درخواست','ok',()=>{const place=val('place')||form.dest;
      db.requests.push({id:uid(),who:'کارمند نمونه',dest:form.dest,place,day:iso(['امروز','فردا','پس‌فردا'].indexOf(form.day)),time:form.time,count:form.count,status:'pending'});
      notify('درخواست جدید: '+place);done('درخواست فرستاده شد')})];
},

approve(p){
  const q=db.requests.find(x=>x.id===p.id);
  const vs=db.vehicles.filter(v=>v.status!=='repair'&&!busy('vehicle',v.id,q)&&daysTo(v.ins)>=0);
  const ds=db.drivers.filter(d=>!busy('driver',d.id,q)&&daysTo(d.license)>=0);
  const opt=(list,id,k)=>`<select id="${id}" data-k="${id}">${list.map(x=>`<option value="${x.id}" ${+form[k]===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>`;
  const warn=vs.filter(v=>daysTo(v.insp)<0||Object.keys(PARTS).some(k=>partState(v,k).s>=3)).map(v=>esc(v.name));
  return ['تأیید درخواست','',card(reqLine(q))+'<label for="v">خودرو</label>'+opt(vs,'v','v')+'<label for="d">راننده</label>'+opt(ds,'d','d')
    +(warn.length?card(row('warn','نیاز به رسیدگی دارد',warn.join('، '),RED)):'')
    +btn('تأیید','ok',()=>{if(!vs.length||!ds.length)return toast('خودرو یا راننده آزاد نیست');q.status='approved';q.vehicle=+val('v');q.driver=+val('d');notify(`مأموریت تأیید شد: ${q.place}، ${drv(q.driver).name}`);done('تأیید شد')})
    +btn('رد','x',()=>{q.status='rejected';notify('درخواست رد شد: '+q.place);done('رد شد')},RED,true)];
},

expense(p){
  const v=myVehicle();form.type=form.type||p.type;
  if(!v)return ['ثبت هزینه','',empty('خودرویی به شما داده نشده است')];
  return ['ثبت هزینه',esc(v.name),grid([['سوخت','fuel',BLUE],['تعمیر','tool',AMB],['سرویس','car',G]].map(([t,i,c])=>tile(t,i,()=>{form.type=t;render()},c,form.type===t)).join(''),3)
    +photo('pic','عکس رسید')+field('amount','مبلغ (تومان)',form.amount||'')+voice('note','توضیح را بگویید')
    +btn('ثبت کن','ok',()=>{const a=num('amount');if(!a)return toast('مبلغ را وارد کنید');
      db.expenses.push({id:uid(),vehicle:v.id,type:form.type,amount:a,note:val('note'),pic:form.pic,date:iso(0)});notify(`${v.name}: ${form.type}، ${fa(a)} تومان`);done('ثبت شد')})];
},

health(p){
  const v=veh(p.id);if(!v)return ['وضعیت ماشین','',empty('خودرویی نیست')];
  return ['وضعیت ماشین',esc(v.name),`<div class="card"><div class="mut">کیلومتر فعلی</div><div class="big">${fa(v.km)}</div></div>`
    +'<h2>قطعات</h2>'+list(Object.keys(PARTS).map(k=>{const st=partState(v,k),q=v.parts[k],pct=Math.min(100,Math.max(4,Math.round((v.km-q.lastKm)/q.everyKm*100)));return item(row(PARTS[k][1],PARTS[k][0],st.text,st.c,st.tag,pct),()=>go('part',{id:v.id,k}))}).join(''))+'<h2>مدارک</h2>'
    +docState('بیمه',v.ins)+docState('معاینه فنی',v.insp)+btn('بازدید ماشین','ok',()=>go('check',{id:v.id}))];
},

check(p){
  const v=veh(p.id),items=['روغن موتور','ترمز و لنت','لاستیک‌ها','چراغ‌ها','آب رادیاتور','باتری'];
  return ['بازدید ماشین',esc(v.name),photo('pic','عکس کیلومترشمار')+field('km','کیلومتر فعلی',form.km||'')
    +items.map((t,i)=>card(`<b>${t}</b>`+grid([['سالم',G],['خراب',RED]].map(([o,c])=>`<button type="button" class="btn${form['c'+i]===o?'':' o'}" style="--c:${c};min-height:50px" aria-pressed="${form['c'+i]===o}" aria-label="${t} ${o}" ${act(()=>{form['c'+i]=o;render()})}>${ic(o==='سالم'?'ok':'x')}<span>${o}</span></button>`).join('')))).join('')
    +voice('note','مشکل را بگویید')
    +btn('ثبت بازدید','ok',()=>{const km=num('km');if(!(km>=v.km))return toast('کیلومتر را درست وارد کنید');
      if(items.some((_,i)=>!form['c'+i]))return toast('همه موردها را انتخاب کنید');
      if(km-v.km>2000&&!confirm('عدد خیلی بزرگ است. درست است؟'))return;
      const bad=items.filter((_,i)=>form['c'+i]==='خراب');v.km=km;
      db.checks.push({id:uid(),vehicle:v.id,km,bad,note:val('note'),date:iso(0)});
      if(bad.length)notify(`${v.name}: خرابی در ${bad.join('، ')}`);done('بازدید ثبت شد')})];
},

part(p){
  const v=veh(p.id),part=v.parts[p.k],st=partState(v,p.k),boss=db.role==='fleet';
  const stages=[[1,`${fa(part.r1)} کیلومتر یا ۳۰ روز مانده`],[2,`${fa(part.r2)} کیلومتر یا ۷ روز مانده`],[3,'رسیدن موعد'],[4,'گذشتن از موعد']];
  return [PARTS[p.k][0],esc(v.name),card(row(PARTS[p.k][1],st.text,'تعویض بعدی: '+fa(part.lastKm+part.everyKm)+' یا '+jdate(st.date),st.c,st.tag)+row('ok','آخرین تعویض: '+fa(part.lastKm),jdate(part.lastDate)))
    +card('<b>خبر دادن به راننده و مدیر</b>'+stages.map(([n,t])=>row('bell',t,'',st.s>=n?AMB:'var(--mut)',st.s>=n?'خبر داده شد':'در انتظار')).join(''))
    +photo('pic','عکس رسید')+btn('عوض شد، ثبت کن','ok',()=>{if(!confirm('تعویض ثبت شود؟'))return;part.lastKm=v.km;part.lastDate=iso(0);part.sent=0;notify(`${v.name}: ${PARTS[p.k][0]} عوض شد`);done('تعویض ثبت شد')})
    +(boss?card('<b>تنظیم زمان تعویض</b>'+field('ek','هر چند کیلومتر؟',part.everyKm)+field('em','یا هر چند ماه؟',part.everyMonths)+field('r1','یادآوری اول (کیلومتر)',part.r1)+field('r2','یادآوری دوم (کیلومتر)',part.r2)+field('lk','کیلومتر آخرین تعویض',part.lastKm)
      +btn('ذخیره تنظیم','ok',()=>{const ek=num('ek'),em=num('em'),r1=num('r1'),r2=num('r2'),lk=num('lk');
        if(!(ek>0&&em>0&&r2>0&&r1>r2&&r1<ek&&lk<=v.km))return toast('عددها درست نیست');
        Object.assign(part,{everyKm:ek,everyMonths:em,r1,r2,lastKm:lk,sent:0});done('ذخیره شد')})):'')];
},

docs(){
  const v=myVehicle(),d=drv(ME);
  return ['مدارک و جریمه‌ها','',docState('گواهینامه',d.license)+(v?docState('بیمه ماشین',v.ins)+docState('معاینه فنی',v.insp):'')
    +'<h2>جریمه‌ها</h2>'+(db.fines.filter(f=>f.driver===ME).map(f=>card(row('warn',esc(f.title),`${fa(f.amount)} تومان، ${jdate(f.date)}`,f.paid?G:RED,f.paid?'پرداخت شد':'پرداخت نشده'))).join('')||empty('جریمه‌ای نیست'))
    +'<h2>عکس مدرک</h2>'+db.docs.map(x=>`<img class="ph" alt="مدرک" src="${x.pic}">`).join('')+photo('pic','عکس مدرک جدید')
    +(form.pic?btn('ذخیره عکس','ok',()=>{db.docs.push({id:uid(),pic:form.pic});save();form={};render();toast('ذخیره شد')}):'')];
},

accident(){
  const v=myVehicle();
  return ['اتفاق فوری','',btn('تماس با اورژانس ۱۱۵','phone',()=>call('115'),RED)+btn('تماس با پلیس ۱۱۰','phone',()=>call('110'),RED,true)
    +photo('pic','عکس از صحنه')+voice('note','بگویید چه شده')
    +btn('خبر دادن به مدیر','bell',()=>{db.accidents.push({id:uid(),vehicle:v&&v.id,note:val('note'),pic:form.pic,date:iso(0)});notify(`تصادف یا اتفاق: ${v?v.name:''} ${val('note')}`);done('در دمو، خبر فقط روی همین گوشی ثبت می‌شود')},AMB)];
},

vehicles:()=>['خودروها','',db.vehicles.map(v=>link(row('car',esc(v.name),`${esc(v.plate)}، ${fa(v.km)} کیلومتر`,v.status==='repair'?AMB:G,{free:'آماده',mission:'مأموریت',repair:'تعمیرگاه'}[v.status]),()=>go('vehicle',{id:v.id}))).join('')
  +(db.role==='fleet'?btn('خودرو جدید','car',()=>go('vehicle',{id:0})):'')],

vehicle(p){
  const v=veh(p.id),boss=db.role==='fleet';
  if(!boss)return S.health(p);
  form.driver=form.driver??(v?v.driver||0:0);
  const sel=`<label for="drv">راننده</label><select id="drv" data-k="driver"><option value="0">بدون راننده</option>${db.drivers.map(d=>`<option value="${d.id}" ${+form.driver===d.id?'selected':''}>${esc(d.name)}</option>`).join('')}</select>`;
  return [v?esc(v.name):'خودرو جدید','',field('name','نام خودرو',form.name??(v?v.name:''),'text')+field('plate','پلاک',form.plate??(v?v.plate:''),'text')+field('km','کیلومتر',form.km??(v?v.km:''))+sel
    +field('ins','بیمه: چند روز مانده؟',form.ins??(v?Math.max(0,daysTo(v.ins)):365))+field('insp','معاینه فنی: چند روز مانده؟',form.insp??(v?Math.max(0,daysTo(v.insp)):365))
    +btn('ذخیره','ok',()=>{const name=val('name'),km=num('km'),di=num('ins'),dp=num('insp'),driver=+val('drv')||null;
      if(!name||!(km>=(v?v.km:0))||isNaN(di)||isNaN(dp))return toast('نام، کیلومتر و روزها را درست وارد کنید');
      if(driver)db.vehicles.forEach(o=>{if(o.driver===driver&&o!==v)o.driver=null});
      const t=v||newVehicle(uid(),name,'',km,null);if(!v)db.vehicles.push(t);
      Object.assign(t,{name,plate:val('plate'),km,driver});
      if(!v||di!==Math.max(0,daysTo(t.ins)))t.ins=iso(di);if(!v||dp!==Math.max(0,daysTo(t.insp)))t.insp=iso(dp);
      done('ذخیره شد')})
    +(v?btn('وضعیت و قطعات','tool',()=>go('health',{id:v.id}),BLUE,true)
      +(v.status!=='mission'?btn(v.status==='repair'?'از تعمیرگاه برگشت':'فرستادن به تعمیرگاه','tool',()=>{v.status=v.status==='repair'?'free':'repair';done('ثبت شد')},AMB,true):'')
      +btn('ثبت جریمه','warn',()=>go('fine',{id:v.id}),RED,true):'')];
},

fine(p){
  const v=veh(p.id);
  return ['ثبت جریمه',esc(v.name),field('title','عنوان',form.title||'جریمه سرعت','text')+field('amount','مبلغ (تومان)',form.amount||'')
    +btn('ثبت','ok',()=>{const a=num('amount');if(!a||!v.driver)return toast(v.driver?'مبلغ را وارد کنید':'این خودرو راننده ندارد');
      db.fines.push({id:uid(),vehicle:v.id,driver:v.driver,title:val('title')||'جریمه',amount:a,date:iso(0),paid:false});notify('جریمه جدید: '+v.name);done('ثبت شد')})];
},

drivers:()=>['رانندگان','',db.drivers.map(d=>card(row('user',esc(d.name),'گواهینامه تا '+jdate(d.license),daysTo(d.license)<=30?AMB:G)+btn('تماس','phone',()=>call(d.phone),G,true))).join('')
  +(db.role==='fleet'?'<h2>راننده جدید</h2>'+field('name','نام',form.name||'','text')+field('phone','موبایل',form.phone||'')+field('lic','گواهینامه: چند روز اعتبار؟',form.lic||'')
    +btn('افزودن راننده','ok',()=>{const n=val('name'),ph=latin(val('phone')),l=num('lic');if(!n||!/^09\d{9}$/.test(ph)||isNaN(l))return toast('نام، موبایل و اعتبار را درست وارد کنید');
      db.drivers.push({id:uid(),name:n,phone:ph,license:iso(l)});save();form={};render();toast('اضافه شد')}):'')],

report(){
  const since=iso(-30),ex=db.expenses.filter(e=>e.date>=since),sum=l=>l.reduce((a,e)=>a+e.amount,0);
  return ['گزارش ۳۰ روز اخیر','',card(row('fuel','هزینه کل',fa(sum(ex))+' تومان',BLUE))
    +['سوخت','تعمیر','سرویس'].map(t=>card(row('doc',t,fa(sum(ex.filter(e=>e.type===t)))+' تومان'))).join('')
    +card(row('car','مأموریت انجام‌شده',fa(db.requests.filter(r=>r.status==='done'&&r.day>=since).length))+row('warn','تصادف و اتفاق',fa(db.accidents.filter(a=>a.date>=since).length),RED))
    +'<h2>به تفکیک خودرو</h2>'+db.vehicles.map(v=>card(row('car',esc(v.name),fa(sum(ex.filter(e=>e.vehicle===v.id)))+' تومان'))).join('')
    +'<h2>آخرین هزینه‌ها</h2>'+(ex.slice(-10).reverse().map(e=>card(row('doc',e.type+'، '+fa(e.amount),esc(veh(e.vehicle).name)+'، '+esc(e.note||''))+(e.pic?`<img class="ph" alt="رسید" src="${e.pic}">`:''))).join('')||empty('هزینه‌ای ثبت نشده'))];
}
};

function tab(s){form={};stack=[{s:'login'},{s:'home'}];if(s!=='home')stack.push({s,tab:true});render();scrollTo(0,0)}
function navBar(cur){
  const r=db.role,v=r==='driver'&&myVehicle();
  const tabs=r==='driver'?[['home','خانه','home'],['health','ماشین من','car'],['docs','مدارک','doc'],['notes','اعلان‌ها','bell']]
    :r==='staff'?[['home','خانه','home'],['notes','اعلان‌ها','bell']]
    :[['home','خانه','home'],['vehicles','خودروها','car'],['drivers','رانندگان','user'],['report','گزارش','doc'],['notes','اعلان‌ها','bell']];
  if(!tabs.some(t=>t[0]===cur))return '';
  return '<nav>'+tabs.map(([s,t,i])=>`<button type="button" ${s===cur?'aria-current="page"':''} ${act(()=>{tab(s);if(s==='health'){stack[stack.length-1].id=v&&v.id;render()}})}><span class="i">${ic(i)}</span>${t}${s==='notes'&&db.notes.length?`<em>${fa(db.notes.length)}</em>`:''}</button>`).join('')+'</nav>';
}
function render(){
  const y=scrollY;acts=[];
  const p=stack[stack.length-1];
  if(p.s==='health'&&p.id===undefined){const v=myVehicle();p.id=v&&v.id}
  const [title,sub,body]=S[p.s](p);
  const main=p.s==='home'||p.tab||(p.s==='health'&&db.role==='driver');
  const bar=p.s==='login'?'':main?navBar(p.s):'';
  const lead=p.s==='home'?`<button type="button" class="ib" ${act(()=>{stack=[{s:'login'}];form={};render()})}>${ic('user')}<span>خروج</span></button>`
    :stack.length>1&&!p.tab?`<button type="button" class="ib" aria-label="برگشت" ${act(back)}>${ic('back')}</button>`:'';
  const top=p.s==='login'?'':`<header>${lead}<div><h1>${title}</h1><small>${sub}</small></div><button type="button" class="ib" ${act(speak)}>${ic('spk')}<span>بشنو</span></button></header>`;
  document.getElementById('app').innerHTML=top+`<main class="${bar?'nav':''}">${body}</main>`+bar;
  scrollTo(0,y);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)acts[+b.dataset.a]()});
document.addEventListener('input',e=>{const k=e.target.dataset.k;if(k)form[k]=e.target.value});
checkReminders();
if(db.role)home();else render();
