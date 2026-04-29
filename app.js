// ============================================================
// ⚙️ CONFIG — แก้ตรงนี้ก่อน deploy
// ============================================================
const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL'; // ← วาง URL จาก Google Apps Script

// ============================================================
const INCOME_CATS = ['ขายของได้','ลงทุน','อื่นๆ'];
const EXPENSE_CATS = ['ซื้อผัก','ค่าแรง','ค่าน้ำแข็ง','ค่าที่/วัน','ค่าที่/ปี','เติมน้ำมัน','จิปาถะ','ค่าน้ำ/เดือน','ค่าไฟ/เดือน','ค่าปลาทู','ค่าถุงใส่ของ','อื่นๆ'];

let entries = [
  // ── Mameaw_Market (มกราคม 2569) ──
  {id:'s1',date:'1/1/2569',type:'รายรับ',cat:'ลงทุน',detail:'ลงทุนครั้งแรกรอบปี',amount:12000,month:'1/2569'},
  {id:'s2',date:'2/1/2569',type:'รายรับ',cat:'ขายของได้',detail:'',amount:13200,month:'1/2569'},
  {id:'s3',date:'2/1/2569',type:'รายจ่าย',cat:'ซื้อผัก',detail:'',amount:6500,month:'1/2569'},
  {id:'s4',date:'2/1/2569',type:'รายจ่าย',cat:'ค่าแรง',detail:'',amount:1300,month:'1/2569'},
  {id:'s5',date:'3/1/2569',type:'รายรับ',cat:'ขายของได้',detail:'',amount:4700,month:'1/2569'},
  {id:'s6',date:'3/1/2569',type:'รายจ่าย',cat:'ค่าแรง',detail:'',amount:1300,month:'1/2569'},
  {id:'s7',date:'3/1/2569',type:'รายจ่าย',cat:'ซื้อผัก',detail:'ค่าไข่ เครื่องพริกแกง',amount:7040,month:'1/2569'},
  // ── รายรับรายจ่าย ร้านผัก (กุมภาพันธ์ 2024) ──
  {id:'e1',date:'1/2/24',type:'รายรับ',cat:'ลงทุน',detail:'เริ่มทำบัญชี',amount:5000,month:'2/24'},
  {id:'e2',date:'1/2/24',type:'รายจ่าย',cat:'ค่าปลาทู',detail:'',amount:770,month:'2/24'},
  {id:'e3',date:'1/2/24',type:'รายจ่าย',cat:'ค่าน้ำแข็ง',detail:'',amount:70,month:'2/24'},
  {id:'e4',date:'1/2/24',type:'รายจ่าย',cat:'ค่าที่/วัน',detail:'',amount:80,month:'2/24'},
  {id:'e5',date:'1/2/24',type:'รายจ่าย',cat:'ค่าแรง',detail:'',amount:500,month:'2/24'},
  {id:'e6',date:'1/2/24',type:'รายจ่าย',cat:'ค่าแรง',detail:'ค่าแรงแม่',amount:500,month:'2/24'},
  {id:'e7',date:'1/2/24',type:'รายจ่าย',cat:'ค่าถุงใส่ของ',detail:'',amount:310,month:'2/24'},
  {id:'e8',date:'1/2/24',type:'รายจ่าย',cat:'เติมน้ำมัน',detail:'',amount:300,month:'2/24'},
  {id:'e9',date:'1/2/24',type:'รายจ่าย',cat:'จิปาถะ',detail:'',amount:500,month:'2/24'},
  {id:'e10',date:'1/2/24',type:'รายรับ',cat:'ขายของได้',detail:'',amount:7770,month:'2/24'},
  {id:'e11',date:'4/2/24',type:'รายรับ',cat:'ลงทุน',detail:'',amount:4100,month:'2/24'},
  {id:'e12',date:'4/2/24',type:'รายจ่าย',cat:'ค่าปลาทู',detail:'',amount:390,month:'2/24'},
  {id:'e13',date:'4/2/24',type:'รายจ่าย',cat:'ค่าน้ำแข็ง',detail:'',amount:50,month:'2/24'},
  {id:'e14',date:'4/2/24',type:'รายจ่าย',cat:'ค่าที่/วัน',detail:'',amount:80,month:'2/24'},
  {id:'e15',date:'4/2/24',type:'รายจ่าย',cat:'ค่าแรง',detail:'',amount:500,month:'2/24'},
  {id:'e16',date:'4/2/24',type:'รายจ่าย',cat:'ค่าแรง',detail:'ค่าแรงแม่',amount:500,month:'2/24'},
  {id:'e17',date:'4/2/24',type:'รายจ่าย',cat:'ค่าถุงใส่ของ',detail:'',amount:100,month:'2/24'},
  {id:'e18',date:'4/2/24',type:'รายจ่าย',cat:'เติมน้ำมัน',detail:'',amount:300,month:'2/24'},
  {id:'e19',date:'4/2/24',type:'รายจ่าย',cat:'จิปาถะ',detail:'',amount:1300,month:'2/24'},
  {id:'e20',date:'4/2/24',type:'รายรับ',cat:'ขายของได้',detail:'',amount:7420,month:'2/24'},
  {id:'e29',date:'14/2/24',type:'รายจ่าย',cat:'ค่าน้ำ/เดือน',detail:'',amount:704,month:'2/24'},
  {id:'e30',date:'14/2/24',type:'รายจ่าย',cat:'ค่าไฟ/เดือน',detail:'',amount:560,month:'2/24'},
  {id:'e31',date:'15/2/24',type:'รายรับ',cat:'ลงทุน',detail:'',amount:8000,month:'2/24'},
  {id:'e32',date:'15/2/24',type:'รายรับ',cat:'ขายของได้',detail:'',amount:6470,month:'2/24'},
];

let pending = [];

function fmt(n){ return Math.round(n).toLocaleString('th-TH'); }
function filterEntries(m){ return m==='all' ? entries : entries.filter(e=>e.month===m); }
function getStats(arr){
  const inc = arr.filter(e=>e.type==='รายรับ').reduce((s,e)=>s+e.amount,0);
  const exp = arr.filter(e=>e.type==='รายจ่าย').reduce((s,e)=>s+e.amount,0);
  return { inc, exp, bal: inc-exp };
}

function renderOverview(){
  const m = document.getElementById('month-sel').value;
  const arr = filterEntries(m);
  const { inc, exp, bal } = getStats(arr);
  document.getElementById('bal-big').innerHTML =
    `<div class="balance-big" style="color:${bal>=0?'var(--green)':'var(--red)'}">฿${fmt(bal)}</div>
     <div class="balance-label">คงเหลือ</div>`;
  document.getElementById('stats').innerHTML =
    `<div class="stat"><div class="stat-label">รายรับรวม</div><div class="stat-val inc">฿${fmt(inc)}</div></div>
     <div class="stat"><div class="stat-label">รายจ่ายรวม</div><div class="stat-val exp">฿${fmt(exp)}</div></div>
     <div class="stat"><div class="stat-label">วันที่ขาย</div><div class="stat-val">${[...new Set(arr.filter(e=>e.cat==='ขายของได้').map(e=>e.date))].length} วัน</div></div>
     <div class="stat"><div class="stat-label">รายการทั้งหมด</div><div class="stat-val">${arr.length}</div></div>`;
  const cats = {};
  arr.filter(e=>e.type==='รายจ่าย').forEach(e=>{ cats[e.cat]=(cats[e.cat]||0)+e.amount; });
  const sorted = Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const maxV = sorted[0]?sorted[0][1]:1;
  const colors = ['#D85A30','#378ADD','#BA7517','#1D9E75','#D4537E','#7F77DD'];
  document.getElementById('cat-bars').innerHTML = sorted.length
    ? sorted.map(([cat,val],i)=>`
        <div class="bar-wrap">
          <div class="bar-label"><span>${cat}</span><span>฿${fmt(val)}</span></div>
          <div class="bar-bg"><div class="bar-fill" style="width:${Math.round(val/maxV*100)}%;background:${colors[i]}"></div></div>
        </div>`).join('')
    : '<div class="empty">ไม่มีรายจ่าย</div>';
  const recInc = arr.filter(e=>e.type==='รายรับ').slice(-5).reverse();
  document.getElementById('recent-inc').innerHTML = recInc.length
    ? recInc.map(e=>`
        <div class="row">
          <div><div class="row-name">${e.cat}</div><div class="row-meta">${e.date}${e.detail?' · '+e.detail:''}</div></div>
          <div class="amount inc">+฿${fmt(e.amount)}</div>
        </div>`).join('')
    : '<div class="empty">ไม่มีข้อมูล</div>';
}

function renderEntries(){
  const m = document.getElementById('month-filter').value;
  const arr = filterEntries(m);
  if(!arr.length){ document.getElementById('entry-list').innerHTML='<div class="empty">ไม่มีรายการ</div>'; return; }
  const byDate = {};
  [...arr].reverse().forEach(e=>{ if(!byDate[e.date]) byDate[e.date]=[]; byDate[e.date].push(e); });
  document.getElementById('entry-list').innerHTML = Object.entries(byDate).map(([date,items])=>`
    <div class="date-grp">${date}</div>
    <div class="card">${items.map(e=>`
      <div class="row">
        <div><div class="row-name">${e.cat}<span class="badge ${e.type==='รายรับ'?'badge-i':'badge-e'}">${e.type==='รายรับ'?'รับ':'จ่าย'}</span></div>
        ${e.detail?`<div class="row-meta">${e.detail}</div>`:''}</div>
        <div class="amount ${e.type==='รายรับ'?'inc':'exp'}">${e.type==='รายรับ'?'+':'-'}฿${fmt(e.amount)}</div>
      </div>`).join('')}</div>`).join('');
}

function updateCats(){
  const t = document.getElementById('f-type').value;
  document.getElementById('f-cat').innerHTML = (t==='รายรับ'?INCOME_CATS:EXPENSE_CATS).map(c=>`<option>${c}</option>`).join('');
}

function addEntry(){
  const date = document.getElementById('f-date').value;
  const amount = parseFloat(document.getElementById('f-amount').value);
  if(!date||!amount){ alert('กรุณากรอกวันที่และจำนวนเงิน'); return; }
  const [y,mo,d] = date.split('-');
  const thDate = `${parseInt(d)}/${parseInt(mo)}/${parseInt(y)+543}`;
  const monthKey = `${parseInt(mo)}/${parseInt(y)+543}`;
  const entry = {
    id: Math.random().toString(36).slice(2,10),
    date: thDate, type: document.getElementById('f-type').value,
    cat: document.getElementById('f-cat').value,
    detail: document.getElementById('f-note').value,
    amount, month: monthKey
  };
  entries.push(entry);
  pending.push(entry);
  document.getElementById('f-amount').value='';
  document.getElementById('f-note').value='';
  renderPending(); renderOverview(); goTab(1);
}

function renderPending(){
  const box = document.getElementById('pending-box');
  if(!pending.length){ box.style.display='none'; return; }
  box.style.display='block';
  document.getElementById('pending-count').textContent = pending.length;
  document.getElementById('pending-list').innerHTML = pending.map(e=>`
    <div class="row">
      <div><div class="row-name">${e.cat}</div><div class="row-meta">${e.date}</div></div>
      <div class="amount ${e.type==='รายรับ'?'inc':'exp'}">${e.type==='รายรับ'?'+':'-'}฿${fmt(e.amount)}</div>
    </div>`).join('');
}

async function pushToSheets(){
  if(!APPS_SCRIPT_URL||APPS_SCRIPT_URL==='YOUR_APPS_SCRIPT_URL'){
    alert('กรุณาตั้งค่า APPS_SCRIPT_URL ใน app.js ก่อนครับ\n\nดูวิธีใน README.md');
    return;
  }
  try {
    await fetch(APPS_SCRIPT_URL,{method:'POST',mode:'no-cors',body:JSON.stringify(pending),headers:{'Content-Type':'application/json'}});
    alert(`บันทึก ${pending.length} รายการลง Google Sheets เรียบร้อย!`);
    pending=[]; renderPending();
  } catch(e){ alert('เกิดข้อผิดพลาด: '+e.message); }
}

async function syncSheet(){
  const btn = document.querySelector('.sync-btn');
  btn.textContent='กำลังซิงค์...';
  // TODO: fetch จาก Apps Script แล้ว merge กับ entries
  await new Promise(r=>setTimeout(r,800));
  btn.textContent='↻ ซิงค์ Sheets';
  alert('ซิงค์เรียบร้อย! (ดูวิธีเชื่อม Sheets จริงใน README.md)');
}

const QUICK_Q = ['วันไหนขายดีสุด?','หมวดรายจ่ายสูงสุด?','กำไรเดือนกุมภาฯ 2024?','แนะนำลดค่าใช้จ่าย','เปรียบเทียบรายรับ 2024 vs 2569'];
document.getElementById('quick-chips').innerHTML = QUICK_Q.map(q=>`<button class="chip" onclick="askQ('${q}')">${q}</button>`).join('');

function askQ(q){ document.getElementById('ai-q').value=q; askAI(); }

function buildSummary(){
  const months = {'2/24':'กุมภาพันธ์ 2024','1/2569':'มกราคม 2569'};
  return Object.entries(months).map(([k,label])=>{
    const arr = entries.filter(e=>e.month===k);
    const {inc,exp,bal} = getStats(arr);
    const cats={};
    arr.filter(e=>e.type==='รายจ่าย').forEach(e=>{cats[e.cat]=(cats[e.cat]||0)+e.amount;});
    const topSell = arr.filter(e=>e.cat==='ขายของได้').sort((a,b)=>b.amount-a.amount)[0];
    return `${label}: รายรับ ${fmt(inc)} บาท, รายจ่าย ${fmt(exp)} บาท, คงเหลือ ${fmt(bal)} บาท\n`
      +`หมวดรายจ่าย: ${Object.entries(cats).map(([c,v])=>`${c} ${fmt(v)} บาท`).join(', ')}\n`
      +(topSell?`วันขายดีสุด: ${topSell.date} (${fmt(topSell.amount)} บาท)\n`:'');
  }).join('\n');
}

async function askAI(){
  const q = document.getElementById('ai-q').value.trim();
  if(!q) return;
  const out = document.getElementById('ai-out');
  out.textContent='กำลังวิเคราะห์...';
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',max_tokens:1000,
        system:`คุณเป็นผู้ช่วยวิเคราะห์บัญชีร้านผัก "แมวมาร์เก็ต" ตอบภาษาไทย กระชับ ชัดเจน ไม่เกิน 150 คำ`,
        messages:[{role:'user',content:`ข้อมูลร้าน:\n${buildSummary()}\n\nคำถาม: ${q}`}]
      })
    });
    const data = await res.json();
    out.textContent = data.content?.[0]?.text||'ไม่สามารถวิเคราะห์ได้';
  } catch(e){ out.textContent='เกิดข้อผิดพลาด กรุณาลองใหม่'; }
  document.getElementById('ai-q').value='';
}

function goTab(i){
  document.querySelectorAll('.tab').forEach((t,j)=>t.classList.toggle('active',i===j));
  document.querySelectorAll('.page').forEach((p,j)=>p.classList.toggle('active',i===j));
}

document.getElementById('f-date').value = new Date().toISOString().split('T')[0];
updateCats(); renderOverview(); renderEntries();
