
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={
panel:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M9 3v18',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
list:'M9 6h12M9 12h12M9 18h12M3 6h.8M3 12h.8M3 18h.8',
tasks:'M9 5h12M9 12h12M9 19h12M2 5l1 1 2-3M2 12l1 1 2-3M2 19l1 1 2-3',
box:'M20 11v8q0 2-2 2H5q-2 0-2-2V6q0-2 2-2h10M8 11l4 4 9-11',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18',
today:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18M8 15h3v2H8z',
next:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18M9 14l2 2-2 2M14 14l2 2-2 2',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
done:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 12l3 3 5-6',
check:'M5 12l4 4L19 6',x:'M6 6l12 12M18 6L6 18',plus:'M12 4v16M4 12h16',
settings:'M10 2h4l.6 2.6 2.2 1.3 2.6-.7 2 3.5-1.9 1.9v2.8l1.9 1.9-2 3.5-2.6-.7-2.2 1.3L14 22h-4l-.6-2.6-2.2-1.3-2.6.7-2-3.5 1.9-1.9v-2.8L2.6 8.7l2-3.5 2.6.7 2.2-1.3ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
trash:'M3 6h18M9 6V3h6v3M5 6l1 14q0 1 2 1h8q2 0 2-1l1-14M10 10v7M14 10v7',
bell:'M4 17h16q-2-3-2-8a6 6 0 0 0-12 0q0 5-2 8M10 20q2 3 4 0M12 2v1',
more:'M5 12h.1M12 12h.1M19 12h.1',
right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',down:'M6 9l6 6 6-6',updown:'M8 9l4-4 4 4M8 15l4 4 4-4',
cloud:'M8 18H6a5 5 0 0 1-.6-10A7 7 0 0 1 19 9a4.5 4.5 0 0 1-.5 9H17M9 14l2 2 4-5',
board:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M9 4v16M15 4v16',
filter:'M3 6h18M6 12h12M10 18h4',
sort:'M7 20V4L3 8M7 4l4 4M17 4v16l4-4M17 20l-4-4',
tag:'M3 4q0-1 1-1h8l10 10-9 9L3 12ZM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
status:'M12 2a10 10 0 1 0 10 10M16 3l1 .5M20.5 7l.5 1M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
flag:'M5 22V4q4-3 8 0t8 0v11q-4 3-8 0t-8 0',
book:'M3 5q5-3 9 0 4-3 9 0v15q-5-3-9 0-4-3-9 0ZM12 5v15',
copy:'M10 9h9q2 0 2 2v8q0 2-2 2h-9q-2 0-2-2v-8q0-2 2-2M15 6V5q0-2-2-2H5Q3 3 3 5v8q0 2 2 2',
edit:'M4 16L16 4q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4',
restore:'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l4 2',
downfile:'M12 3v12M7 10l5 5 5-5M4 16v5h16v-5',
upfile:'M12 15V3M7 8l5-5 5 5M4 16v5h16v-5',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7v.2',
text:'M2 18 7 5l5 13M4 14h6M21 18v-8M21 14a3.5 4 0 1 1-7 0 3.5 4 0 1 1 7 0',
menu:'M3 5h18M3 12h18M3 19h18'
};
function I(n,s=18){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n==='more'?3.4:n==='check'?2.7:1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[n]+'"/></svg>'}
const esc=v=>String(v??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const clip=v=>'<span class="clip">'+esc(v)+'</span>';
const btn=(act,inside,cls='',title='',more='')=>'<button type="button" data-do="'+esc(act)+'" class="'+cls+'" '+(title?'aria-label="'+esc(title)+'" title="'+esc(title)+'"':'')+' '+more+'>'+inside+'</button>';
const ib=(act,icon,title,sz=18,extra='')=>btn(act,I(icon,sz),'icon '+extra,title);
const logo='<svg width="31" height="32" viewBox="0 0 34 34" fill="none"><rect x="2" y="2" width="30" height="30" rx="9" fill="#2564ed"/><path d="M9 17l5.5 5.5L25 11" stroke="white" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const avatar='<svg width="36" height="36" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#d8e8ff"/><clipPath id="face"><circle cx="20" cy="20" r="20"/></clipPath><g clip-path="url(#face)"><path fill="#3169ce" d="M3 41q3-13 17-13t17 13"/><path fill="#ffcf9d" d="M16 26v6q4 4 8 0v-6"/><path fill="#ed9d68" d="M16 27v2l8 3v-6"/><path fill="#ffcf9d" d="M9 19Q4 16 8 23l3 1q1 6 9 6t9-6l3-1q4-7-1-4Q32 6 20 7T9 19"/><path fill="#262932" d="M10 21Q4 15 10 10Q12 4 19 5Q27 1 29 8Q35 9 30 21L28 15Q22 15 20 11Q18 15 12 15Z"/><path d="M15 19v1M25 19v1M18 25q2 2 4 0" stroke="#34333a" stroke-width="1.5" fill="none" stroke-linecap="round"/></g></svg>';
const names=['Semua Tugas','Hari Ini','Mendatang','Selesai','Sampah'];
const statusNames=['Belum mulai','Dikerjakan','Selesai'],priNames=['Tinggi','Sedang','Rendah'];
const colors=[['#ebe7ff','#6344b8','#8c70e8','Ungu'],['#dff1ff','#2169ad','#479ae8','Biru'],['#ffeadb','#ad561d','#f49653','Jingga'],['#dff5eb','#227558','#35b389','Hijau'],['#fce4ef','#ad3b75','#e774aa','Merah muda'],['#fff1c6','#946208','#e4b744','Kuning'],['#eff0f2','#60646d','#9ca0a9','Abu-abu'],['#ffe3e2','#bd343d','#e8505c','Merah'],['#e3efff','#215fc0','#3985ed'],['#dcf6e8','#14764c','#27b179']];
const tint=n=>'style="--tint:'+colors[n][0]+';--fg:'+colors[n][1]+';--dot:'+colors[n][2]+'"';
const pad=n=>String(n).padStart(2,'0'),iso=d=>[String(d.getFullYear()).padStart(4,'0'),pad(d.getMonth()+1),pad(d.getDate())].join('-'),dateOf=s=>new Date(s+'T12:00:00');
let today=iso(new Date()),month=dateOf(today);month.setDate(1);
function shift(n,base=today){let d=dateOf(base);d.setDate(d.getDate()+n);return iso(d)}
const fmt=(s,long=false)=>dateOf(s).toLocaleDateString('id-ID',{day:'numeric',month:long?'long':'short',year:long||s.slice(0,4)!==today.slice(0,4)?'numeric':undefined});
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,10);
function initial(){
 const courses=['Pemrograman Web','Basis Data','UI/UX Design','Metode Penelitian','Jaringan Komputer'].map((name,i)=>({name,id:'c'+i,color:i,sample:true}));
 const tasks=[
 ['Laporan Praktikum Modul 5',0,1,0,0,'Lengkapi hasil pengujian dan sertakan tangkapan layar aplikasi.'],
 ['Rancangan ERD Perpustakaan',1,0,0,0,'Tentukan entitas, atribut, relasi, dan kardinalitas.'],
 ['Wireframe Aplikasi Mobile',2,1,1,1,'Buat alur dari halaman masuk sampai beranda.'],
 ['Review Jurnal Penelitian',3,0,2,1,'Bandingkan tujuan, metode, dan hasil penelitian.'],
 ['Simulasi Jaringan LAN',4,0,3,2,''],
 ['Implementasi REST API',0,1,5,0,''],
 ['Normalisasi Database',1,0,7,1,''],
 ['Presentasi Design Thinking',2,2,-1,1,''],
 ['Proposal Penelitian',3,2,-2,0,''],
 ['Kuis Topologi Jaringan',4,2,-4,2,'']
 ].map(([title,c,status,n,priority,notes])=>({id:uid(),title,course:'c'+c,status,date:shift(n),priority,notes,sample:true,trash:false,time:''}));
 return {name:'Ecel',courses,tasks,dark:false,view:0}
}
const key='deadline.in.v1';
let db,temporary=false;
try{db=JSON.parse(localStorage.getItem(key))||initial()}catch{db=initial();temporary=true}
let page='0',sort='default',filters={},q='',undoHandler,timer;
const pop=$('#pop'),dlg=$('#dlg'),get=id=>db.tasks.find(t=>t.id===id),course=id=>db.courses.find(c=>c.id===id),live=()=>db.tasks.filter(t=>!t.trash),current=()=>course(page)?.name||names[page];
const matches=(t,s)=>(t.title+' '+(course(t.course)?.name||'')+' '+t.notes).toLowerCase().includes(s.toLowerCase().trim());
const overdue=t=>t.status!==2&&(t.date<today||t.date===today&&t.time&&t.time<new Date().toTimeString().slice(0,5));
const reminders=()=>live().filter(t=>t.status!==2&&t.date<=shift(1)).sort(byDate);
const byDate=(a,b)=>(a.date+(a.time||'23:59')).localeCompare(b.date+(b.time||'23:59'));
function scope(p=page){return db.tasks.filter(t=>p==='4'?t.trash:!t.trash&&(p==='0'||p==='1'&&t.date===today||p==='2'&&t.date>today&&t.status!==2||p==='3'&&t.status===2||t.course===p))}
function filtered(){
 const a=scope().filter(t=>matches(t,q)&&Object.entries(filters).every(([k,v])=>String(t[k])===v));
 const cmp={default:(a,b)=>(a.status===2)-(b.status===2)||byDate(a,b),date:byDate,late:(a,b)=>byDate(b,a),priority:(a,b)=>a.priority-b.priority,status:(a,b)=>a.status-b.status,title:(a,b)=>a.title.localeCompare(b.title,'id'),course:(a,b)=>(course(a.course)?.name||'').localeCompare(course(b.course)?.name||'')};
 return a.sort(cmp[sort])
}
function persist(){try{localStorage.setItem(key,JSON.stringify(db));temporary=false}catch{temporary=true}}
function toast(msg,undo){clearTimeout(timer);undoHandler=undo;const el=$('#toast');el.hidden=false;el.innerHTML=esc(msg)+(undo?btn('undo','Urungkan'):'');timer=setTimeout(()=>{el.hidden=true;undoHandler=null},5000)}
function save(msg,undo){persist();render();if(msg)toast(msg,undo);if(temporary)toast('Penyimpanan tidak tersedia. Segera ekspor cadangan.')}
function sidebar(){
 const nav=(n,i)=>btn('page:'+n,I(i,19)+names[n]+(n<3?'<span class="count">'+scope(String(n)).filter(t=>t.status!==2).length+'</span>':''),'nav '+(page===String(n)?'active':''));
 $('#side').innerHTML='<div class="brand row">'+logo+'<div>Deadline<span>.in</span></div>'+ib('sidebar','panel','Tutup sidebar')+'</div>'+
 btn('search',I('search',19)+'Cari tugas<kbd>Ctrl K</kbd>','nav')+
 '<div class="section row">Ruang kerja</div>'+['tasks','today','next','done'].map((i,n)=>nav(n,i)).join('')+
 '<div class="section between">Mata kuliah'+ib('newcourse','plus','Tambah mata kuliah')+'</div>'+
 db.courses.map(c=>'<div class="course">'+btn('page:'+c.id,'<span style="color:'+colors[c.color][2]+'">'+I('book',18)+'</span>'+clip(c.name),'nav '+(page===c.id?'active':''),c.name)+ib('course:'+c.id,'more','Edit '+c.name,16)+'</div>').join('')+
 '<div class="bottom">'+nav(4,'trash')+btn('settings',I('settings',19)+'Pengaturan','nav')+
 btn('settings',avatar+'<div class="grow"><b class="clip">'+esc(db.name)+'</b><small>Ruang pribadi</small></div>'+I('updown',16),'profile')+'</div>';
}
function topbar(){
 $('#top').innerHTML=ib('sidebar','panel','Buka sidebar',19,'menu')+'<span class="crumb">Ruang kerja</span><span class="crumb">'+I('right',14)+'</span><strong class="clip">'+esc(current())+'</strong><div class="right">'+btn('storage',I(temporary?'info':'cloud',18)+(temporary?'Belum tersimpan':'Tersimpan'),'saved')+
 btn('alerts',I('bell',20)+(reminders().length?'<i class="unread"></i>':''),'icon','Pengingat deadline')+ib('more','more','Menu lainnya',21)+'</div>';
}
function render(){
 document.body.classList.toggle('dark',db.dark);
 sidebar();topbar();
 const n=scope().length,done=scope().filter(t=>t.status===2).length;
 $('#head').innerHTML='<div class="grow"><h1>'+esc(current())+'</h1><div class="progress row">'+(page==='4'?n+' tugas di sampah':page==='2'?n+' tugas mendatang':'<div class="track"><div style="width:'+(n?100*done/n:0)+'%"></div></div>'+done+' dari '+n+' tugas selesai')+'</div></div>'+(page==='4'?btn('emptytrash',I('trash',17)+'Kosongkan','secondary danger','',''+(n?'':'disabled')):btn('new',I('plus',19)+'Tugas baru','primary'));
 const view=page==='4'?0:db.view;
 $('#bar').innerHTML='<div class="tabs">'+['Daftar','Papan','Kalender'].slice(0,page==='4'?1:3).map((s,i)=>btn('view:'+i,I(['list','board','calendar'][i],17)+s,'tab '+(i===view?'on':''))).join('')+'</div><div class="tools">'+btn('filter',I('filter',18)+'<span>Filter</span>','tool '+(Object.keys(filters).length?'on':''),'Filter')+btn('sort',I('sort',17)+'<span>Urutkan</span>','tool '+(sort!=='default'?'on':''),'Urutkan')+'<div class="rule"></div>'+btn('find',I('search',18),'tool '+(q?'on':''),'Cari di tampilan ini')+'</div>';
 const chips=Object.entries(filters).map(([k,v])=>btn('clear:'+k,clip(k==='course'?course(v)?.name||'Tanpa mata kuliah':k==='priority'?priNames[v]:statusNames[v])+I('x',14),'chip')).join('');
 $('#filters').innerHTML=chips+(q?btn('clear:q',clip(q)+I('x',14),'chip'):'');
 const a=filtered();
 $('#list').innerHTML=view===2?calendar(a):view===1?board(a):table(a);
}
function badge(t){
 let c=course(t.course);
 return btn('pickcourse:'+t.id,clip(c?.name||'Tanpa mata kuliah'),'tag',c?.name||'Pilih mata kuliah',tint(c?.color??6))
}
const statusText=n=>'<i></i>'+statusNames[n];
const statusTint=n=>tint([6,8,9][n]);
const statusBtn=t=>btn('pickstatus:'+t.id,statusText(t.status),'status','Status '+statusNames[t.status],statusTint(t.status));
function priorityIcon(n){return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke-width="2.65" stroke-linecap="round">'+[0,1,2].map(i=>'<path d="M'+(3+i*5)+' 13v-'+(4+i*3.5)+'" stroke="'+(i<=2-n?['#ef5152','#efa92c','#38b985'][n]:'#dce0e6')+'"/>').join('')+'</svg>'}
function priority(t){return btn('pickpriority:'+t.id,priorityIcon(t.priority)+priNames[t.priority],'priority','Prioritas '+priNames[t.priority])}
function due(t){const soon=t.date===shift(1),now=t.date===today;
 return btn('due:'+t.id,I('calendar',16)+'<span>'+(now?'Hari ini':soon?'Besok':t.date===shift(-1)?'Kemarin':fmt(t.date))+(t.time?'<time>'+t.time+'</time>':'')+'</span>','date '+(overdue(t)||now&&t.status!==2?'urgent':soon&&t.status!==2?'soon':''),fmt(t.date,true)+' '+t.time+(overdue(t)?' (terlewat)':''))}
function first(t,card=false){return '<div class="first">'+(t.trash?ib('restore:'+t.id,'restore','Pulihkan'):btn('check:'+t.id,t.status===2?I('check',14):'','check '+(t.status===2?'done':''),'Tandai '+t.title+(t.status===2?' belum selesai':' selesai'),'role="checkbox" aria-checked="'+(t.status===2)+'"'))+btn((t.trash?'options:':'edit:')+t.id,card?esc(t.title):clip(t.title),'taskname',t.title)+'</div>'}
function empty(){let filtering=q||Object.keys(filters).length;return '<div class="empty">'+I('box',32)+'<h3>'+(filtering?'Tidak ada tugas yang cocok':page==='4'?'Sampah kosong':'Belum ada tugas di sini')+'</h3>'+(filtering?btn('reset','Hapus filter dan pencarian','secondary'):page==='4'||page==='3'?'':btn('new',I('plus')+'Tugas baru','secondary'))+'</div>'}
function table(tasks){
 return '<div class="gridrow titles">'+[['title','text','Nama tugas'],['course','book','Mata kuliah'],['status','status','Status'],['date','calendar','Deadline'],['priority','flag','Prioritas']].map(([k,i,s])=>btn('order:'+k,I(i,16)+s,sort===k?'on':'','Urutkan berdasarkan '+s)).join('')+'</div>'+
 (tasks.length?tasks.map(t=>'<div class="gridrow '+(t.status===2?'finished':'')+'">'+first(t)+badge(t)+statusBtn(t)+due(t)+priority(t)+ib('options:'+t.id,'more','Opsi '+t.title)+'</div>').join('')+(page==='4'?'':btn('new',I('plus')+'Tambah tugas','addrow')):empty())
}
function board(tasks){
 return '<div class="board">'+statusNames.map((s,i)=>{
 const a=tasks.filter(t=>t.status===i);
 return '<div class="lane" data-lane="'+i+'"><div class="row"><span class="status" '+statusTint(i)+'>'+statusText(i)+'</span><span class="count">'+a.length+'</span><div class="grow"></div>'+ib('addstatus:'+i,'plus','Tambah tugas '+s)+'</div>'+
 a.map(t=>'<div class="card '+(t.status===2?'finished':'')+'" draggable="true" data-card="'+t.id+'"><div class="between">'+badge(t)+ib('options:'+t.id,'more','Opsi '+t.title)+'</div>'+first(t,true)+'<div class="between">'+due(t)+priority(t)+'</div></div>').join('')+btn('addstatus:'+i,I('plus')+'Tambah tugas','addrow')+'</div>'
 }).join('')+'</div>'
}
function calendar(tasks){
 const start=shift(-(month.getDay()+6)%7,iso(month)),end=new Date(month.getFullYear(),month.getMonth()+1,0),n=Math.ceil(((month.getDay()+6)%7+end.getDate())/7)*7;
 let html='<div class="calnav"><h3>'+month.toLocaleDateString('id-ID',{month:'long',year:'numeric'})+'</h3>'+btn('month:0','Hari ini','secondary')+ib('month:-1','left','Bulan sebelumnya')+ib('month:1','right','Bulan berikutnya')+'</div><div class="cal">'+['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d=>'<div class="dayname">'+d+'</div>').join('');
 for(let i=0;i<n;i++){
 const d=shift(i,start),a=tasks.filter(t=>t.date===d);
 html+='<div class="day '+(d.slice(0,7)!==iso(month).slice(0,7)?'faded':'')+'" data-do="adddate:'+d+'">'+btn('day:'+d,Number(d.slice(-2)),'daynum '+(d===today?'today':''),fmt(d,true))+a.slice(0,3).map(t=>btn('edit:'+t.id,esc(t.title),'event '+(t.status===2?'finished':''),t.title,tint(course(t.course)?.color??6))).join('')+(a.length>3?btn('day:'+d,'+'+(a.length-3),'event',fmt(d,true),tint(6)):'')+'</div>'
 }
 return html+'</div>'
}
const opt=(a,n,i='',sel=false,extra='')=>btn(a,(i?I(i,17):'')+clip(n)+(sel?I('check',16):''),'opt '+extra+(sel?' selected':''));
const sep='<div class="divider"></div>';
function popup(anchor,html){
 pop.innerHTML=html;pop.hidden=false;
 const r=anchor.getBoundingClientRect(),h=pop.offsetHeight,w=pop.offsetWidth;
 pop.style.left=Math.max(7,Math.min(innerWidth-w-8,r.left))+'px';
 pop.style.top=Math.max(7,Math.min(innerHeight-h-8,r.bottom+h+8<innerHeight?r.bottom+5:r.top-h-5))+'px';
 pop.querySelector('button')?.focus({preventScroll:true})
}
function modal(title,body,action){
 pop.hidden=true;
 dlg.innerHTML='<div class="dialoghead between"><h2 id="dialog-title">'+esc(title)+'</h2>'+ib('close','x','Tutup')+'</div><form id="form">'+body+'</form>';
 dlg.setAttribute('aria-labelledby','dialog-title');
 $('#form').onsubmit=e=>{e.preventDefault();if(action)action(Object.fromEntries(new FormData(e.target)))};
 if(!dlg.open)dlg.showModal();
 dlg.querySelector('[autofocus]')?.focus()
}
function closeModal(){dlg.close()}
const foot=(submit,extra='',red=false)=>'<div class="foot">'+extra+btn('close','Batal','secondary')+'<button type="submit" class="primary '+(red?'red':'')+'">'+esc(submit)+'</button></div>';
function confirmAction(title,detail,send,fn){modal(title,'<p class="note">'+esc(detail)+'</p>'+foot(send,'',true),()=>{closeModal();fn()})}
function select(name,items,v){return '<select name="'+name+'">'+items.map(([value,label])=>'<option value="'+esc(value)+'" '+(String(v)===String(value)?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select>'}
const pairs=a=>a.map((s,i)=>[i,s]),courses=()=>[['','Tanpa mata kuliah'],...db.courses.map(c=>[c.id,c.name])];
function editTask(t,defaults={},focusDate=false){
 const a=t||{title:'',date:page==='2'?shift(1):today,time:'',course:course(page)?.id||filters.course||'',status:page==='3'?2:Number(filters.status||0),priority:Number(filters.priority||1),notes:'',...defaults};
 modal(t?'Edit tugas':'Tugas baru','<div class="formgrid"><label class="full">Nama tugas<input name="title" '+(!focusDate?'autofocus':'')+' required pattern=".*\\S.*" maxlength="180" placeholder="Apa yang perlu dikerjakan?" value="'+esc(a.title)+'"></label><label class="full">Mata kuliah'+select('course',courses(),a.course)+'</label><label>Status'+select('status',pairs(statusNames),a.status)+'</label><label>Prioritas'+select('priority',pairs(priNames),a.priority)+'</label><label>Deadline<input type="date" min="1000-01-01" max="9999-12-31" name="date" '+(focusDate?'autofocus':'')+' required value="'+a.date+'"></label><label>Jam (opsional)<input type="time" name="time" value="'+a.time+'"></label><label class="full">Catatan<textarea name="notes" maxlength="15000" placeholder="Tambahkan detail tugas…">'+esc(a.notes)+'</textarea></label></div>'+foot(t?'Simpan':'Tambah tugas',t?btn('trash:'+t.id,I('trash',17)+'Hapus','danger'):''),
 v=>{
 const next={id:t?.id||uid(),...v,title:v.title.trim(),priority:+v.priority,status:+v.status,trash:false};
 if(t)Object.assign(t,next,{sample:false});else db.tasks.unshift(next);
 closeModal();afterEdit(t||next,t?'Perubahan disimpan':'Tugas ditambahkan')
 })
}
function afterEdit(t,msg){
 if(!filtered().includes(t)){page='0';filters={};q='';sort='default'}
 if(db.view===2){month=dateOf(t.date);month.setDate(1)}
 save(msg)
}
function editCourse(c){
 let color=c?.color??db.courses.length%8;
 modal(c?'Edit mata kuliah':'Mata kuliah baru','<label>Nama mata kuliah<input name="name" autofocus required pattern=".*\\S.*" maxlength="60" value="'+esc(c?.name)+'" placeholder="Contoh: Kalkulus"></label><p class="note">Warna</p><div class="swatches"></div><p class="danger" id="err"></p>'+foot(c?'Simpan':'Tambahkan',c?btn('removecourse:'+c.id,I('trash',16)+'Hapus','danger'):''),
 v=>{
 const name=v.name.trim();
 if(db.courses.some(x=>x!==c&&x.name.toLowerCase()===name.toLowerCase())){$('#err').textContent='Mata kuliah ini sudah ada.';return}
 if(c)Object.assign(c,{name,color,sample:false});else db.courses.push({id:'c'+uid(),name,color});
 closeModal();save('Mata kuliah disimpan')
 });
 function draw(){
 $('.swatches').innerHTML=colors.slice(0,8).map((v,i)=>'<button type="button" aria-label="'+v[3]+'" aria-pressed="'+(color===i)+'" class="swatch '+(color===i?'on':'')+'" '+tint(i)+'>'+(i===color?I('check'):'')+'</button>').join('');
 $$('.swatch').forEach((b,i)=>b.onclick=()=>{color=i;draw();$$('.swatch')[i].focus()})
 }
 draw()
}
function chooseFilters(){
 modal('Filter tugas','<div class="formgrid">'+[['course','Mata kuliah',courses()],['status','Status',pairs(statusNames)],['priority','Prioritas',pairs(priNames)]].map(([key,title,items])=>'<label class="full">'+title+select(key,[['*','Semua'],...items],filters[key]??'*')+'</label>').join('')+'</div>'+foot('Terapkan',btn('reset','Atur ulang','danger')),
 v=>{filters=Object.fromEntries(Object.entries(v).filter(([k,x])=>x!=='*'));closeModal();render()})
}
function hits(a,alerts=false){
 return a.map(t=>btn((t.trash?'restore:':'edit:')+t.id,I(t.trash?'restore':t.status===2?'done':'calendar')+'<div class="grow">'+clip(t.title)+'<small class="clip '+(overdue(t)?'danger':'')+'">'+(alerts?(overdue(t)?'Terlewat':t.date===today?'Hari ini':'Besok')+' · ':'')+esc(fmt(t.date,true))+(t.time?' · '+t.time:'')+' · '+esc(course(t.course)?.name||'Tanpa mata kuliah')+'</small></div>','opt')).join('')||'<p class="note">'+(alerts?'Tidak ada tugas yang terlewat atau jatuh tempo hari ini dan besok.':'Tidak ada tugas ditemukan.')+'</p>'
}
function search(){
 modal('Cari tugas','<input autofocus placeholder="Nama tugas, mata kuliah, atau catatan" aria-label="Cari tugas" id="term" autocomplete="off"><div class="hits"></div>',()=>$('.hits button')?.click());
 const input=$('#term');input.oninput=()=>$('.hits').innerHTML=hits(live().filter(t=>matches(t,input.value)).sort(byDate));input.oninput();
}
function settings(){
 modal('Pengaturan','<div class="formgrid"><label>Nama profil<input name="name" maxlength="36" required pattern=".*\\S.*" autofocus value="'+esc(db.name)+'"></label><label>Tema'+select('theme',[[0,'Terang'],[1,'Gelap']],+db.dark)+'</label></div><p class="note">Tugas disimpan di browser ini. Ekspor cadangan sebelum pindah perangkat, membuka versi lain, atau membersihkan data browser.</p>'+sep+opt('export','Ekspor cadangan JSON','downfile')+opt('import','Impor cadangan JSON','upfile')+opt('subjects','Kelola mata kuliah','book')+(db.tasks.some(t=>t.sample)||db.courses.some(c=>c.sample)?opt('wipe','Hapus data contoh','trash',false,'danger'):'')+foot('Simpan'),
 v=>{db.name=v.name.trim();db.dark=v.theme==='1';closeModal();save('Pengaturan disimpan')})
}
function exportFile(){
 let url=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));
 let link=document.createElement('a');link.href=url;link.download='Deadline-in-'+today+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),8000)
}
function parseData(s){
 const a=JSON.parse(s),ids=new Set();
 function check(ok){if(!ok)throw Error('invalid')}
 function validId(id){check(typeof id==='string'&&/^[a-z0-9]{2,60}$/.test(id)&&!ids.has(id));ids.add(id);return id}
 const str=(v,n)=>typeof v==='string'&&v.length<=n;
 check(str(a.name,36)&&a.name.trim()&&Array.isArray(a.courses)&&Array.isArray(a.tasks)&&[0,1,2].includes(a.view));
 const cs=a.courses.map(c=>{check(str(c.name,60)&&c.name.trim()&&Number.isInteger(c.color)&&c.color>=0&&c.color<8&&c.id[0]==='c');return {id:validId(c.id),name:c.name,color:c.color,sample:!!c.sample}});
 const ts=a.tasks.map(t=>{
 check(str(t.title,180)&&t.title.trim()&&str(t.notes,15000)&&str(t.date,10)&&/^\d{4}-\d\d-\d\d$/.test(t.date)&&t.date>='1000-01-01'&&iso(dateOf(t.date))===t.date&&str(t.time,5)&&(!t.time||/^([01]\d|2[0-3]):[0-5]\d$/.test(t.time))&&[0,1,2].includes(t.status)&&[0,1,2].includes(t.priority)&&(t.course===''||cs.some(c=>c.id===t.course)));
 return {id:validId(t.id),title:t.title,course:t.course,status:t.status,priority:t.priority,notes:t.notes,date:t.date,time:t.time,sample:!!t.sample,trash:!!t.trash}
 });
 return {name:a.name,courses:cs,tasks:ts,dark:!!a.dark,view:a.view}
}
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{
 const a=parseData(await f.text());
 confirmAction('Ganti data di perangkat ini?',a.tasks.length+' tugas dan '+a.courses.length+' mata kuliah dari cadangan akan menggantikan seluruh data sekarang.','Impor',()=>{
 try{localStorage.setItem(key,JSON.stringify(a))}catch{toast('Cadangan gagal disimpan. Data lama tetap tersedia.');return}
 db=a;navigate('0');save('Cadangan diimpor')
 })
 }catch{modal('Gagal mengimpor','<p class="note">Pilih file JSON hasil ekspor Deadline.in yang valid. Data saat ini masih utuh.</p>'+btn('import','Pilih file lain','secondary'))}
};
function navigate(p){page=p;q='';sort='default';filters={};month=dateOf(today);month.setDate(1);document.body.classList.remove('open');closeModal();render();window.scrollTo(0,0)}
function change(t,k,v){if(t[k]===v)return;let prev=t[k],demo=t.sample;t[k]=v;t.sample=false;save(k==='status'&&v===2?'Tugas selesai':'Tugas diperbarui',()=>{t[k]=prev;t.sample=demo;save('Perubahan diurungkan')})}
function run(el){
 const [cmd,id,arg]=el.dataset.do.split(':'),t=get(id),c=course(id);
 pop.hidden=true;
 if(t?.trash&&['pickstatus','pickpriority','pickcourse','due','edit'].includes(cmd))return run({dataset:{do:'trashdetail:'+id}});
 switch(cmd){
 case 'sidebar':
 if(matchMedia('(max-width:1060px)').matches){document.body.classList.remove('closed');document.body.classList.toggle('open')}
 else{document.body.classList.remove('open');document.body.classList.toggle('closed')}break;
 case 'page':navigate(id);break;
 case 'view':db.view=+id;save();break;
 case 'close':closeModal();break;
 case 'undo':if(undoHandler)undoHandler();break;
 case 'settings':settings();break;
 case 'storage':modal('Penyimpanan lokal','<p class="note">'+(temporary?'Penyimpanan browser tidak tersedia. Ekspor cadangan sebelum menutup halaman.':'Perubahan tersimpan otomatis di browser ini. Versi file dan versi online memiliki penyimpanan terpisah.')+'</p>'+btn('export',I('downfile')+'Ekspor cadangan','secondary'));break;
 case 'more':popup(el,opt('export','Ekspor cadangan','downfile')+opt('import','Impor cadangan','upfile')+sep+opt('settings','Pengaturan','settings')+opt('help','Bantuan','info'));break;
 case 'help':modal('Cara menggunakan Deadline.in','<p class="note">Pilih Tugas baru untuk mengatur judul, mata kuliah, prioritas, dan deadline. Klik judul untuk mengedit atau centang kotak untuk menyelesaikan tugas.</p><p class="note">Di Papan, seret kartu ke kolom lain atau buka kartu untuk mengubah status. Di Kalender, pilih tanggal untuk melihat tugas hari tersebut.</p><p class="note">Lonceng menampilkan tugas terlewat, hari ini, dan besok selama aplikasi dibuka. Waktu mengikuti perangkatmu.</p><p class="note">Ctrl K untuk mencari, N untuk tugas baru, dan Esc untuk menutup menu.</p>');break;
 case 'alerts':modal('Pengingat deadline','<p class="note">Tugas terlewat, hari ini, dan besok. Pengingat hanya tampil di dalam aplikasi.</p><div class="hits">'+hits(reminders(),true)+'</div>');break;
 case 'export':exportFile();break;
 case 'import':$('#file').click();break;
 case 'subjects':modal('Mata kuliah',db.courses.map(x=>opt('course:'+x.id,x.name,'edit')).join('')+sep+opt('newcourse','Tambah mata kuliah','plus'));break;
 case 'wipe':confirmAction('Hapus data contoh?','Tugas contoh yang belum kamu ubah dan mata kuliah contoh yang tidak dipakai akan dihapus. Tugas buatanmu tetap ada.','Hapus contoh',()=>{
 db.tasks=db.tasks.filter(x=>!x.sample);db.courses=db.courses.filter(x=>!x.sample||db.tasks.some(y=>y.course===x.id));navigate('0');save('Data contoh dihapus')
 });break;
 case 'newcourse':editCourse();break;
 case 'course':editCourse(c);break;
 case 'removecourse':confirmAction('Hapus mata kuliah?',c.name+' akan dihapus. Seluruh tugasnya tetap tersimpan tanpa mata kuliah.','Hapus',()=>{
 db.courses=db.courses.filter(x=>x!==c);db.tasks.forEach(x=>{if(x.course===id)x.course=''});if(page===id)page='0';delete filters.course;save('Mata kuliah dihapus')
 });break;
 case 'search':search();break;
 case 'find':modal('Cari di '+current(),'<input name="query" autofocus value="'+esc(q)+'" placeholder="Cari tugas atau catatan…" aria-label="Pencarian">'+foot('Cari'),v=>{q=v.query.trim();closeModal();render()});break;
 case 'reset':filters={};q='';closeModal();render();break;
 case 'clear':if(id==='q')q='';else delete filters[id];render();break;
 case 'filter':chooseFilters();break;
 case 'sort':popup(el,[['default','Bawaan'],['date','Deadline terdekat'],['late','Deadline terjauh'],['priority','Prioritas tertinggi'],['title','Nama A–Z'],['course','Mata kuliah'],['status','Status']].map(([k,s])=>opt('order:'+k,s,'',sort===k)).join(''));break;
 case 'order':sort=id;render();break;
 case 'month':if(id==='0'){month=dateOf(today);month.setDate(1)}else month.setMonth(month.getMonth()+Number(id));render();break;
 case 'day':modal(fmt(id,true),'<div class="hits">'+hits(filtered().filter(x=>x.date===id))+'</div><div class="foot">'+btn('adddate:'+id,I('plus')+'Tugas baru','primary')+'</div>');break;
 case 'new':editTask();break;
 case 'adddate':editTask(null,{date:id});break;
 case 'addstatus':editTask(null,{status:+id});break;
 case 'edit':case 'due':editTask(t,{},cmd==='due');break;
 case 'check':change(t,'status',t.status===2?0:2);break;
 case 'pickstatus':case 'pickcourse':case 'pickpriority':{
 const k=cmd.slice(4),items=k==='course'?courses():pairs(k==='status'?statusNames:priNames);
 popup(el,items.map(([v,s])=>opt('set'+k+':'+id+':'+v,s,'',t[k]===v)).join(''));break
 }
 case 'setstatus':case 'setpriority':case 'setcourse':change(t,cmd.slice(3),cmd==='setcourse'?arg:+arg);break;
 case 'options':popup(el,t.trash?opt('restore:'+id,'Pulihkan','restore')+opt('delete:'+id,'Hapus permanen','trash',false,'danger'):opt('edit:'+id,'Edit tugas','edit')+opt('copy:'+id,'Duplikat','copy')+sep+opt('trash:'+id,'Hapus','trash',false,'danger'));break;
 case 'copy':{const a={...t,title:t.title.slice(0,170)+' (salinan)',id:uid(),sample:false};db.tasks.unshift(a);save('Tugas diduplikat',()=>{db.tasks=db.tasks.filter(x=>x!==a);save('Duplikasi dibatalkan')});break}
 case 'trashdetail':modal(t.title,'<p class="note">Pulihkan tugas untuk mengeditnya.</p>'+btn('restore:'+id,'Pulihkan','primary'));break;
 case 'trash':closeModal();t.trash=true;save('Dipindahkan ke sampah',()=>{t.trash=false;save('Tugas dipulihkan')});break;
 case 'restore':closeModal();t.trash=false;save('Tugas dipulihkan');break;
 case 'delete':case 'emptytrash':confirmAction(t?'Hapus permanen?':'Kosongkan sampah?',(t?t.title:'Semua tugas di sampah')+' akan dihapus dan tidak bisa dipulihkan.','Hapus permanen',()=>{db.tasks=db.tasks.filter(x=>t?x!==t:!x.trash);save('Dihapus permanen')});break;
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');
 if(el){run(el);return}
 if(!pop.contains(e.target))pop.hidden=true;
 if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal()}
});
document.addEventListener('keydown',e=>{
 if(dlg.open)return;
 if(e.key==='Escape'){pop.hidden=true;document.body.classList.remove('open');return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
 else if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()==='n'&&page!=='4')editTask()
});
let dragged;
document.addEventListener('dragstart',e=>{const card=e.target.closest('[data-card]');if(card){dragged=card.dataset.card;e.dataTransfer.setData('text/plain',dragged);e.dataTransfer.effectAllowed='move'}});
document.addEventListener('dragover',e=>{const lane=e.target.closest('.lane');if(!lane||!dragged)return;e.preventDefault();$$('.lane').forEach(b=>b.classList.toggle('over',lane===b))});
document.addEventListener('drop',e=>{const lane=e.target.closest('.lane');if(!lane||!dragged)return;e.preventDefault();change(get(dragged),'status',+lane.dataset.lane);dragged=null;$$('.over').forEach(el=>el.classList.remove('over'))});
document.addEventListener('dragend',()=>{dragged=null;$$('.over').forEach(el=>el.classList.remove('over'))});
window.addEventListener('resize',()=>pop.hidden=true);
window.addEventListener('scroll',()=>pop.hidden=true);
function refreshTime(){
 if(dlg.open||!pop.hidden||dragged)return;
 let now=iso(new Date());if(today!==now){today=now;render()}else if(live().some(t=>t.date===today&&t.time))render()
}
setInterval(refreshTime,30000);window.addEventListener('focus',refreshTime);
persist();render();

