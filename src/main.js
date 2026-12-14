
import './style.css';

const inventory = [
  {name:'Inside Cabin', spend:184000, impressions:920000, enquiries:1420, leads:318, planned:1000000, delivered:920000, cpm:200, cpl:579},
  {name:'Ocean View', spend:216000, impressions:1080000, enquiries:1760, leads:402, planned:1100000, delivered:1080000, cpm:200, cpl:537},
  {name:'Balcony', spend:268000, impressions:1190000, enquiries:2130, leads:516, planned:1250000, delivered:1190000, cpm:225, cpl:519},
  {name:'Suite', spend:172000, impressions:610000, enquiries:980, leads:224, planned:700000, delivered:610000, cpm:282, cpl:768},
  {name:'Family Cabin', spend:140000, impressions:780000, enquiries:1210, leads:296, planned:820000, delivered:780000, cpm:179, cpl:473}
];
const regions = [
  {name:'Kerala', spend:218000, impressions:980000, enquiries:1920, cpl:441, cpm:222, leads:492},
  {name:'Maharashtra', spend:246000, impressions:1120000, enquiries:2140, cpl:468, cpm:220, leads:526},
  {name:'Karnataka', spend:174000, impressions:790000, enquiries:1460, cpl:477, cpm:220, leads:365},
  {name:'Tamil Nadu', spend:156000, impressions:720000, enquiries:1320, cpl:481, cpm:217, leads:324},
  {name:'Delhi NCR', spend:186000, impressions:840000, enquiries:1510, cpl:516, cpm:221, leads:361},
  {name:'Telangana', spend:112000, impressions:520000, enquiries:930, cpl:516, cpm:215, leads:217}
];
const media = [
  {name:'GPay', planned:1850000, delivered:1710000, spend:412000, enquiries:3180, cpm:241},
  {name:'Hotstar', planned:1450000, delivered:1390000, spend:568000, enquiries:4320, cpm:409}
];
const money = n => '₹' + Math.round(n).toLocaleString('en-IN');
const compact = n => n>=1000000 ? (n/1000000).toFixed(2)+'M' : n>=1000 ? (n/1000).toFixed(0)+'K' : n.toLocaleString('en-IN');
let selectedRegion = 'All Regions';
let selectedInventory = 'All Inventory';

function render(){
  const inv = selectedInventory==='All Inventory' ? inventory : inventory.filter(x=>x.name===selectedInventory);
  const reg = selectedRegion==='All Regions' ? regions : regions.filter(x=>x.name===selectedRegion);
  const spend = inv.reduce((a,x)=>a+x.spend,0);
  const impressions = inv.reduce((a,x)=>a+x.impressions,0);
  const enquiries = inv.reduce((a,x)=>a+x.enquiries,0);
  const budget = 1450000;
  const cpm = spend/impressions*1000;
  const cpl = spend/enquiries;
  const deliveredPct = 100*media.reduce((a,x)=>a+x.delivered,0)/media.reduce((a,x)=>a+x.planned,0);

  document.querySelector('#root').innerHTML = `
  <div class="app-shell">
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="sidebar-label">WORKSPACE</div>
      <a class="side-link active" href="#overview"><span>◫</span> Overview</a>
      <a class="side-link" href="#inventory"><span>▤</span> Inventory insights</a>
      <a class="side-link" href="#media"><span>◉</span> Media delivery</a>
      <a class="side-link" href="#regions"><span>⌖</span> Regional demand</a>
      <div class="sidebar-bottom"><div class="support-mark">✦</div><b>Need a clearer view?</b><small>Your campaign intelligence, all in one place.</small></div>
    </aside>
    <div class="workspace">
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark"><span></span><span></span><span></span></div>
        <div><div class="brand-name">CORDELIA <em>CRUISES</em></div><div class="brand-sub">CAMPAIGN INTELLIGENCE</div></div>
      </div>
      <div class="top-right"><label class="global-search"><span>⌕</span><input id="globalSearch" type="search" placeholder="Search dashboard" aria-label="Search dashboard"></label><button class="icon-button" id="notificationBtn" aria-label="Show notifications">♧<i></i></button><span class="top-divider"></span><span class="profile-avatar" aria-label="Cordelia marketing team">CM</span><span class="period-label">FY 2026–27</span></div>
    </header>

    <main class="main" id="overview">
      <section class="hero">
        <div><div class="eyebrow">MARKETING PERFORMANCE / INDIA</div><h1>Campaign <i>Dashboard</i></h1><p>A clear view of media delivery, demand generation and lead quality.</p></div>
        <div class="hero-ship"><div class="sun"></div><div class="wave w1"></div><div class="wave w2"></div><div class="ship"><div class="ship-top"></div><div class="ship-body"></div><div class="ship-line"></div></div><div class="hero-caption">SAIL INTO BETTER INSIGHTS <span>✦</span></div></div>
      </section>

      <section class="toolbar">
        <div class="filter-group">
          <label class="filter"><span>DATE RANGE</span><input id="dateRange" type="date" value="2026-12-14"></label>
          <label class="filter"><span>INVENTORY</span><select id="inventoryFilter"><option>All Inventory</option>${inventory.map(x=>`<option ${selectedInventory===x.name?'selected':''}>${x.name}</option>`).join('')}</select></label>
          <label class="filter"><span>REGION</span><select id="regionFilter"><option>All Regions</option>${regions.map(x=>`<option ${selectedRegion===x.name?'selected':''}>${x.name}</option>`).join('')}</select></label>
        </div>
        <button class="export-btn" id="exportBtn"><span>↓</span> EXPORT REPORT</button>
      </section>

      <section class="kpi-grid">
        ${kpi('APPROVED BUDGET',money(budget),'Campaign allocation','◈')}
        ${kpi('ACTUAL SPEND',money(spend),`${(spend/budget*100).toFixed(1)}% of approved budget`,'↗')}
        ${kpi('EFFECTIVE CPM',money(cpm),'Cost per 1,000 impressions','◎')}
        ${kpi('DELIVERED IMPRESSIONS',compact(impressions),'Across selected inventory','◉')}
        ${kpi('TOTAL ENQUIRIES',enquiries.toLocaleString('en-IN'),'Campaign-generated enquiries','✧')}
        ${kpi('CPL',money(cpl),'Cost per enquiry','⌁')}
      </section>

      <div class="section-heading" id="inventory"><div><span class="section-index">01</span><div><h2>Inventory-wise demand <i>& lead quality</i></h2><p>Understand which cabin categories are creating the strongest demand.</p></div></div><span class="section-tag">INVENTORY PERFORMANCE</span></div>
      <section class="two-col">
        <article class="panel demand-panel">
          <div class="panel-head"><div><h3>Inventory demand overview</h3><p>Enquiries and lead volume by cabin category</p></div><span class="mini-select">ENQUIRIES ↗</span></div>
          <div class="bar-chart">${inventory.map((x,i)=>`<div class="bar-row"><div class="bar-label">${x.name}</div><div class="bar-track"><div class="bar-fill" style="width:${x.enquiries/2130*100}%"></div></div><b>${x.enquiries.toLocaleString('en-IN')}</b></div>`).join('')}</div>
          <div class="chart-foot"><span><i class="legend-dot teal"></i> Enquiries generated</span><span><i class="legend-dot gold"></i> Highest demand: Balcony</span></div>
        </article>
        <article class="panel quality-panel">
          <div class="panel-head"><div><h3>Lead quality snapshot</h3><p>Enquiry-to-qualified lead conversion</p></div><span class="badge-soft">LEAD QUALITY</span></div>
          <div class="quality-content"><div class="donut-wrap"><div class="donut"><div><strong>24.8%</strong><small>AVG. CONVERSION</small></div></div></div><div class="quality-legend">${inventory.slice(0,4).map((x,i)=>`<div><span class="qdot q${i}"></span><span>${x.name}</span><b>${(x.leads/x.enquiries*100).toFixed(1)}%</b></div>`).join('')}</div></div>
          <div class="quality-note"><span>✦</span> Balcony leads the portfolio in total qualified leads.</div>
        </article>
      </section>
      <section class="panel table-panel">
        <div class="panel-head"><div><h3>Inventory-wise performance table</h3><p>Spend, delivery and lead efficiency by inventory type</p></div><span class="table-count">05 INVENTORY TYPES</span></div>
        <div class="table-scroll"><table><thead><tr><th>INVENTORY</th><th>SPEND</th><th>IMPRESSIONS</th><th>ENQUIRIES</th><th>QUALIFIED LEADS</th><th>CPM</th><th>CPL</th></tr></thead><tbody>${inv.map(x=>`<tr><td><strong>${x.name}</strong></td><td>${money(x.spend)}</td><td>${compact(x.impressions)}</td><td>${x.enquiries.toLocaleString('en-IN')}</td><td>${x.leads}</td><td>${money(x.cpm)}</td><td><b>${money(x.cpl)}</b></td></tr>`).join('')}</tbody></table></div>
      </section>

      <div class="section-heading second" id="media"><div><span class="section-index">02</span><div><h2>CPM & media delivery <i>intelligence</i></h2><p>Compare planned delivery against actual platform performance.</p></div></div><span class="section-tag">MEDIA EFFECTIVENESS</span></div>
      <section class="two-col media-grid">
        <article class="panel delivery-panel">
          <div class="panel-head"><div><h3>Planned vs. delivered</h3><p>Impression delivery by media partner</p></div><span class="badge-soft"> ${(deliveredPct).toFixed(1)}% OVERALL DELIVERY</span></div>
          <div class="delivery-list">${media.map((m,i)=>`<div class="delivery-item"><div class="delivery-title"><b>${m.name}</b><span>${compact(m.delivered)} <small>/ ${compact(m.planned)}</small></span></div><div class="delivery-track"><div class="delivery-fill d${i}" style="width:${m.delivered/m.planned*100}%"></div></div><div class="delivery-meta"><span>${(m.delivered/m.planned*100).toFixed(1)}% delivered</span><span>${money(m.cpm)} CPM</span></div></div>`).join('')}</div>
          <div class="delivery-insight"><span>↗</span><div><b>Delivery tracking</b><small>Both media partners are tracking close to planned impression commitments.</small></div></div>
        </article>
        <article class="panel media-summary">
          <div class="panel-head"><div><h3>Media mix contribution</h3><p>Spend and enquiry contribution</p></div><span class="mini-select">BY PLATFORM</span></div>
          <div class="mix-chart"><div class="mix-ring"><div class="mix-center"><strong>₹9.8L</strong><small>TOTAL SPEND</small></div></div><div class="mix-legend"><div><i class="legend-dot teal"></i><span>GPay</span><b>42%</b></div><div><i class="legend-dot gold"></i><span>Hotstar</span><b>58%</b></div></div></div>
          <div class="media-stats"><div><small>TOTAL MEDIA ENQUIRIES</small><b>7,500</b></div><div><small>BLENDED MEDIA CPM</small><b>₹315</b></div></div>
        </article>
      </section>
      <section class="panel table-panel compact-table">
        <div class="panel-head"><div><h3>Inventory-wise media delivery table</h3><p>Platform delivery and efficiency summary</p></div></div>
        <div class="table-scroll"><table><thead><tr><th>MEDIA PARTNER</th><th>PLANNED IMP.</th><th>DELIVERED IMP.</th><th>DELIVERY %</th><th>SPEND</th><th>ENQUIRIES</th><th>CPM</th></tr></thead><tbody>${media.map(x=>`<tr><td><strong>${x.name}</strong></td><td>${compact(x.planned)}</td><td>${compact(x.delivered)}</td><td><span class="status-pill">${(x.delivered/x.planned*100).toFixed(1)}%</span></td><td>${money(x.spend)}</td><td>${x.enquiries.toLocaleString('en-IN')}</td><td>${money(x.cpm)}</td></tr>`).join('')}</tbody></table></div>
      </section>

      <div class="section-heading second" id="regions"><div><span class="section-index">03</span><div><h2>Geographic <i>demand</i></h2><p>Explore regional demand signals and campaign efficiency across India.</p></div></div><span class="section-tag">REGIONAL INTELLIGENCE</span></div>
      <section class="geo-grid">
        <article class="panel map-panel"><div class="panel-head"><div><h3>Demand across India</h3><p>Regional enquiry distribution</p></div><span class="badge-soft">INDIA</span></div>
          <div class="map-area"><svg viewBox="0 0 340 390" role="img" aria-label="Illustrative map of India with regional demand markers"><path class="india-shape" d="M119 17 L153 28 167 50 195 56 206 83 229 94 235 123 260 143 245 165 255 190 236 211 224 241 207 261 197 290 178 319 163 355 143 370 126 342 119 313 102 287 92 258 77 238 66 208 50 185 61 159 53 134 75 114 82 87 100 72 96 45Z"/><path class="map-line" d="M83 114 L226 215 M67 184 L220 183 M105 73 L196 290 M73 238 L235 165"/><circle class="pin p1" cx="104" cy="251" r="9"/><circle class="pin p2" cx="133" cy="284" r="7"/><circle class="pin p3" cx="161" cy="316" r="8"/><circle class="pin p4" cx="179" cy="173" r="11"/><circle class="pin p5" cx="150" cy="91" r="7"/><circle class="pin p6" cx="174" cy="127" r="6"/><text x="22" y="257">KERALA</text><text x="184" y="178">MAHARASHTRA</text><text x="184" y="320">TAMIL NADU</text><text x="185" y="92">DELHI NCR</text></svg><div class="map-legend"><span><i class="pin-key high"></i> High demand</span><span><i class="pin-key mid"></i> Medium demand</span><span><i class="pin-key low"></i> Emerging</span></div></div>
        </article>
        <article class="panel region-panel"><div class="panel-head"><div><h3>Regional performance</h3><p>Select a region to inspect its metrics</p></div><label class="region-select"><select id="regionSelect"><option>All Regions</option>${regions.map(x=>`<option ${selectedRegion===x.name?'selected':''}>${x.name}</option>`).join('')}</select></label></div>
          <div class="region-metrics">${[['TOTAL SPEND',money(reg.reduce((a,x)=>a+x.spend,0))],['IMPRESSIONS',compact(reg.reduce((a,x)=>a+x.impressions,0))],['ENQUIRIES',reg.reduce((a,x)=>a+x.enquiries,0).toLocaleString('en-IN')],['AVG. CPL',money(reg.reduce((a,x)=>a+x.cpl,0)/reg.length)]].map(x=>`<div><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div>
          <div class="region-insight"><span>✦</span><div><b>${selectedRegion==='All Regions'?'Kerala is a leading demand market':selectedRegion+' campaign snapshot'}</b><small>${selectedRegion==='All Regions'?'Strong regional demand creates opportunities to optimise inventory and media allocation.':'Regional metrics update based on your selected geography.'}</small></div></div>
        </article>
      </section>
      <section class="panel table-panel region-table">
        <div class="panel-head"><div><h3>Region-wise performance table</h3><p>Compare campaign efficiency across key markets</p></div><span class="table-count">${reg.length} REGIONS</span></div>
        <div class="table-scroll"><table><thead><tr><th>REGION</th><th>SPEND</th><th>IMPRESSIONS</th><th>ENQUIRIES</th><th>QUALIFIED LEADS</th><th>CPM</th><th>CPL</th></tr></thead><tbody>${reg.map(x=>`<tr><td><strong>${x.name}</strong></td><td>${money(x.spend)}</td><td>${compact(x.impressions)}</td><td>${x.enquiries.toLocaleString('en-IN')}</td><td>${x.leads}</td><td>${money(x.cpm)}</td><td><b>${money(x.cpl)}</b></td></tr>`).join('')}</tbody></table></div>
      </section>
      <footer><div class="footer-brand">CORDELIA <em>CRUISES</em></div><span>CAMPAIGN BUSINESS INTELLIGENCE · FRONTEND DEMO</span><span>FIGURES SHOWN ARE ILLUSTRATIVE</span></footer>
    </main>
    </div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  </div>`;
  document.querySelector('#inventoryFilter').addEventListener('change',e=>{selectedInventory=e.target.value;render()});
  document.querySelector('#regionFilter').addEventListener('change',e=>{selectedRegion=e.target.value;render()});
  document.querySelector('#regionSelect').addEventListener('change',e=>{selectedRegion=e.target.value;render()});
  document.querySelector('#exportBtn').addEventListener('click',exportCSV);
  document.querySelector('#globalSearch').addEventListener('input',e=>{
    const query=e.target.value.trim().toLowerCase();
    document.querySelectorAll('tbody tr').forEach(row=>{row.hidden=!!query&&!row.textContent.toLowerCase().includes(query)});
    document.querySelectorAll('.bar-row').forEach(row=>{row.hidden=!!query&&!row.textContent.toLowerCase().includes(query)});
  });
  document.querySelector('#notificationBtn').addEventListener('click',()=>showToast('You’re all caught up. Campaign data is current for FY 2026–27.'));
  document.querySelectorAll('.side-link').forEach(link=>link.addEventListener('click',()=>{
    document.querySelectorAll('.side-link').forEach(item=>item.classList.remove('active'));
    link.classList.add('active');
  }));
}
function kpi(label,value,sub,icon){return `<article class="kpi-card"><div class="kpi-top"><span>${label}</span><i>${icon}</i></div><strong>${value}</strong><small>${sub}</small><div class="kpi-accent"></div></article>`}
function showToast(message){const toast=document.querySelector('#toast');toast.textContent=message;toast.classList.add('visible');clearTimeout(window.__cordeliaToast);window.__cordeliaToast=setTimeout(()=>toast.classList.remove('visible'),3200)}
function exportCSV(){
  const rows=[['Region','Spend','Impressions','Enquiries','Qualified Leads','CPM','CPL'],...regions.map(x=>[x.name,x.spend,x.impressions,x.enquiries,x.leads,x.cpm,x.cpl])];
  const csv=rows.map(r=>r.join(',')).join('\n');const blob=new Blob([csv],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='cordelia-campaign-performance.csv';a.click();URL.revokeObjectURL(a.href);showToast('Campaign performance report exported successfully.');
}
render();
