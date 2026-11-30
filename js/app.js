// AYOUB & CO. — App
const properties = [
  {id:1, title:"فيلا 5 غرف نوم في دبي هيلز استيت", sub:"إطلالة على الغولف", area:"دبي هيلز استيت", areaKey:"hills", type:"villa", beds:5, baths:6, sq:5200, price:9800000, priceTxt:"9,800,000 درهم", tab:"buy", img:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80", views:281, feat:true, tag:"للبيع"},
  {id:2, title:"شقة غرفة نوم في وسط مدينة دبي", sub:"إطلالة على برج خليفة", area:"وسط مدينة دبي", areaKey:"downtown", type:"apartment", beds:1, baths:2, sq:860, price:1850000, tab:"buy", img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80", views:268, feat:true, tag:"للبيع"},
  {id:3, title:"بنتهاوس 4 غرف نوم في دبي مارينا", sub:"مفروشة بالكامل", area:"دبي مارينا", areaKey:"marina", type:"penthouse", beds:4, baths:5, sq:4800, price:14500000, tab:"buy", img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80", views:265, feat:true, tag:"للبيع"},
  {id:4, title:"فيلا 6 غرف نوم في نخلة جميرا", sub:"مفروشة بالكامل", area:"نخلة جميرا", areaKey:"palm", type:"villa", beds:6, baths:7, sq:7800, price:38000000, tab:"buy", img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80", views:271, feat:true, tag:"للبيع"},
  {id:5, title:"شقة غرفتي نوم في دبي مارينا", sub:"مفروشة بالكامل", area:"دبي مارينا", areaKey:"marina", type:"apartment", beds:2, baths:3, sq:1320, price:2350000, tab:"buy", img:"https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&q=80", views:273, feat:false, tag:"للبيع"},
  {id:6, title:"شقة استوديو في قرية جميرا الدائرية", sub:"عائد إيجاري مرتفع", area:"قرية جميرا الدائرية", areaKey:"jvc", type:"apartment", beds:0, baths:1, sq:430, price:520000, tab:"buy", img:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80", views:196, feat:false, tag:"للبيع"},
  {id:7, title:"شقة غرفتي نوم في وسط مدينة دبي", sub:"مفروشة بالكامل", area:"وسط مدينة دبي", areaKey:"downtown", type:"apartment", beds:2, baths:3, sq:1400, price:240000, priceTxt:"240,000 درهم / سنوياً", tab:"rent", img:"https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80", views:387, feat:true, tag:"للإيجار"},
  {id:8, title:"تاون هاوس 3 غرف نوم في دبي لاند", sub:"جاهزة للسكن", area:"دبي لاند", areaKey:"mbr", type:"townhouse", beds:3, baths:4, sq:2000, price:160000, priceTxt:"160,000 درهم / سنوياً", tab:"rent", img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", views:247, feat:false, tag:"للإيجار"},
  {id:9, title:"فيلا 4 غرف نوم في دبي هيلز استيت", sub:"جاهزة للسكن", area:"دبي هيلز استيت", areaKey:"hills", type:"villa", beds:4, baths:5, sq:3900, price:420000, priceTxt:"420,000 درهم / سنوياً", tab:"rent", img:"https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80", views:273, feat:false, tag:"للإيجار"},
  {id:10, title:"فيلا 5 غرف نوم في نخلة جبل علي", sub:"خطة دفع مرنة • نخلة جبل علي", area:"نخلة جبل علي", areaKey:"palm", type:"villa", beds:5, baths:6, sq:6500, price:18500000, priceTxt:"18,500,000 درهم", tab:"offplan", img:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80", views:265, feat:true, tag:"على الخارطة"},
  {id:11, title:"تاون هاوس 4 غرف نوم في دبي لاند", sub:"خطة دفع مرنة • داماك لاجونز", area:"دبي لاند", areaKey:"mbr", type:"townhouse", beds:4, baths:4, sq:2300, price:2450000, tab:"offplan", img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80", views:291, feat:true, tag:"على الخارطة"},
  {id:12, title:"شقة غرفتي نوم في دبي كريك هاربر", sub:"خطة دفع مرنة • كريك ووترز", area:"دبي كريك هاربر", areaKey:"creek", type:"apartment", beds:2, baths:2, sq:1120, price:2450000, tab:"offplan", img:"https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&q=80", views:249, feat:true, tag:"على الخارطة"},
];

let currentTab = 'buy';
let visibleCount = 6;
let compare = new Set();
let searchState = {type:'all', area:'all', beds:'all', price:'all', listing:'buy'};

// Render properties
function renderProperties(){
  const grid = document.getElementById('propertiesGrid');
  let filtered = properties.filter(p=>{
    if(p.tab !== currentTab) return false;
    if(searchState.type !== 'all' && p.type !== searchState.type) return false;
    if(searchState.area !== 'all' && p.areaKey !== searchState.area) return false;
    if(searchState.beds !== 'all'){
      if(searchState.beds==='studio' && p.beds!==0) return false;
      if(searchState.beds==='5+' && p.beds <5) return false;
      if(['1','2','3','4'].includes(searchState.beds) && String(p.beds)!==searchState.beds) return false;
    }
    if(searchState.price !== 'all'){
      const limits={ '1m':1000000,'2m':2000000,'3m':3000000,'5m':5000000,'10m':10000000,'20m':20000000};
      if(p.price > limits[searchState.price]) return false;
    }
    return true;
  });
  // if no filter result, show current tab only
  if(filtered.length===0 && (searchState.type!=='all' || searchState.area!=='all' || searchState.beds!=='all' || searchState.price!=='all')){
    filtered = properties.filter(p=>p.tab===currentTab).slice(0, visibleCount);
  } else {
    filtered = filtered.slice(0, visibleCount);
  }
  if(filtered.length===0){
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;background:#fff;border-radius:16px;border:1px dashed #ddd">
      <p style="opacity:.6">لا توجد نتائج مطابقة — جرب تغيير الفلاتر</p>
      <button class="btn-primary" style="margin-top:12px" onclick="resetFilters()">إعادة ضبط الفلاتر</button></div>`;
    return;
  }
  grid.innerHTML = filtered.map(p=>`
    <article class="prop-card" data-id="${p.id}">
      <div class="prop-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy">
        <div class="prop-badges">
          <span class="badge-tag">${p.tag}</span>
          ${p.feat?'<span class="badge-feat"><i class="fa-solid fa-star"></i> مميز</span>':''}
        </div>
        <div class="prop-topbar">
          <span class="prop-views"><i class="fa-regular fa-eye"></i> ${p.views}</span>
          <button class="prop-compare" onclick="toggleCompare(${p.id})" title="مقارنة"><i class="${compare.has(p.id)?'fa-solid':'fa-regular'} fa-code-compare"></i></button>
        </div>
      </div>
      <div class="prop-body">
        <div class="prop-price">${p.priceTxt || new Intl.NumberFormat('en-AE').format(p.price) + ' درهم'} ${p.tab==='rent'?'':''}</div>
        <h3 class="prop-title">${p.title}</h3>
        <p class="prop-sub">${p.sub}</p>
        <p style="font-size:12px;opacity:.6"><i class="fa-solid fa-location-dot"></i> ${p.area}</p>
        <div class="prop-meta">
          <span><i class="fa-solid fa-bed"></i> ${p.beds===0?'استوديو':p.beds+' غرف'}</span>
          <span><i class="fa-solid fa-bath"></i> ${p.baths} حمامات</span>
          <span><i class="fa-solid fa-ruler-combined"></i> ${p.sq.toLocaleString()} قدم²</span>
        </div>
        <div class="prop-foot">
          <span class="prop-type">${p.type==='apartment'?'شقة':p.type==='villa'?'فيلا':p.type==='townhouse'?'تاون هاوس':p.type==='penthouse'?'بنتهاوس':p.type==='office'?'مكتب':'دوبلكس'}</span>
          <div class="prop-actions">
            <button class="icon-btn" onclick="showToast('تم حفظ العقار في المفضلة')" title="حفظ"><i class="fa-regular fa-heart"></i></button>
            <button class="icon-btn" onclick="contactAbout(${p.id})" title="تواصل"><i class="fa-brands fa-whatsapp"></i></button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
  document.getElementById('loadMoreBtn').style.display = filtered.length >= properties.filter(p=>p.tab===currentTab).length ? 'none':'inline-flex';
  if(properties.filter(p=>p.tab===currentTab).length <= visibleCount) document.getElementById('loadMoreBtn').style.display='none';
  else document.getElementById('loadMoreBtn').style.display='inline-flex';
}

function resetFilters(){
  searchState={type:'all', area:'all', beds:'all', price:'all', listing:currentTab};
  document.getElementById('typeFilter').value='all';
  document.getElementById('areaFilter').value='all';
  document.getElementById('bedFilter').value='all';
  document.getElementById('priceFilter').value='all';
  renderProperties();
}

// Tabs
document.querySelectorAll('#propertyTabs .pill').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('#propertyTabs .pill').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    currentTab = btn.dataset.tab;
    visibleCount = 6;
    renderProperties();
  });
});
document.getElementById('loadMoreBtn')?.addEventListener('click', ()=>{
  visibleCount += 6;
  renderProperties();
});

// Search tabs
document.querySelectorAll('.search-tabs .tab').forEach(t=>{
  t.addEventListener('click', ()=>{
    document.querySelectorAll('.search-tabs .tab').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    searchState.listing = t.dataset.filter;
    // also switch property tab to match
    currentTab = t.dataset.filter;
    document.querySelectorAll('#propertyTabs .pill').forEach(p=>{
      p.classList.toggle('active', p.dataset.tab===currentTab);
    });
    visibleCount=6;
    renderProperties();
    showToast(`تم اختيار: ${t.textContent} — ${properties.filter(p=>p.tab===currentTab).length} عقار`);
  });
});

// Filters
['typeFilter','areaFilter','bedFilter','priceFilter'].forEach(id=>{
  document.getElementById(id)?.addEventListener('change', e=>{
    const map={typeFilter:'type',areaFilter:'area',bedFilter:'beds',priceFilter:'price'};
    searchState[map[id]] = e.target.value;
  });
});
document.getElementById('searchBtn').addEventListener('click', (e)=>{
  e.preventDefault();
  searchState.type = document.getElementById('typeFilter').value;
  searchState.area = document.getElementById('areaFilter').value;
  searchState.beds = document.getElementById('bedFilter').value;
  searchState.price = document.getElementById('priceFilter').value;
  visibleCount=6;
  renderProperties();
  document.getElementById('properties').scrollIntoView({behavior:'smooth'});
  const count = properties.filter(p=>{
    if(p.tab!==searchState.listing && p.tab!==currentTab) return false;
    // simple count
    return true;
  }).length;
  showToast('جاري عرض النتائج حسب الفلترة...');
});
function setAreaFilter(v){ document.getElementById('areaFilter').value=v; searchState.area=v; document.getElementById('searchBtn').click(); return false; }
window.setAreaFilter=setAreaFilter;

// Hero slider
let slideIndex=0;
const slides=document.querySelectorAll('.slide');
const dots=document.querySelectorAll('.slider-dots .dot');
function showSlide(i){
  slideIndex=i;
  slides.forEach((s,idx)=>s.classList.toggle('active', idx===i));
  dots.forEach((d,idx)=>d.classList.toggle('active', idx===i));
}
dots.forEach(d=>d.addEventListener('click', ()=>showSlide(+d.dataset.slide)));
document.getElementById('nextSlide').addEventListener('click', ()=>showSlide((slideIndex+1)%slides.length));
document.getElementById('prevSlide').addEventListener('click', ()=>showSlide((slideIndex-1+slides.length)%slides.length));
setInterval(()=>showSlide((slideIndex+1)%slides.length), 6000);

// Mobile menu
const menuToggle=document.getElementById('menuToggle');
const mobileMenu=document.getElementById('mobileMenu');
menuToggle.addEventListener('click', ()=>mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>mobileMenu.classList.remove('open')));
window.addEventListener('scroll', ()=>{
  document.getElementById('navbar').style.boxShadow = window.scrollY>10 ? '0 4px 20px rgba(0,0,0,.06)' : 'none';
});

// Counters
const observer=new IntersectionObserver(entries=>{
  entries.forEach(ent=>{
    if(ent.isIntersecting){
      ent.target.querySelectorAll('.counter').forEach(c=>{
        const target=+c.dataset.target;
        let cur=0; const step=Math.ceil(target/40);
        const iv=setInterval(()=>{
          cur+=step; if(cur>=target){cur=target;clearInterval(iv)}
          c.textContent=cur;
        },30);
      });
      observer.unobserve(ent.target);
    }
  });
},{threshold:.4});
observer.observe(document.querySelector('.stats'));

// Budget pills
document.querySelectorAll('#budgetPills button').forEach(b=>{
  b.addEventListener('click', ()=>{
    document.querySelectorAll('#budgetPills button').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('fBudget').value=b.dataset.value;
  });
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', e=>{
  e.preventDefault();
  const btn=document.getElementById('submitBtn');
  const name=document.getElementById('fName').value.trim();
  const phone=document.getElementById('fPhone').value.trim();
  if(!name || !phone){ showToast('الرجاء إدخال الاسم ورقم الجوال'); return; }
  btn.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
  btn.disabled=true;
  setTimeout(()=>{
    btn.innerHTML='تم الإرسال <i class="fa-solid fa-check"></i>';
    document.getElementById('formSuccess').classList.add('show');
    showToast('تم استلام طلبك — سنتواصل خلال أقل من ساعة');
    // WhatsApp deep link
    const msg=`مرحبا AYOUB & CO.%0Aالاسم: ${encodeURIComponent(name)}%0Aالجوال: ${encodeURIComponent(phone)}%0Aالميزانية: ${encodeURIComponent(document.getElementById('fBudget').value)}%0Aالرسالة: ${encodeURIComponent(document.getElementById('fMessage').value||'')}`;
    setTimeout(()=>window.open(`https://wa.me/971588660330?text=${msg}`,'_blank'),800);
    setTimeout(()=>{ btn.innerHTML='إرسال <i class="fa-solid fa-paper-plane"></i>'; btn.disabled=false; }, 2500);
  }, 900);
});

// Toast
function showToast(msg){
  const t=document.getElementById('toast');
  t.innerHTML=`<i class="fa-solid fa-circle-check"></i> ${msg}`;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 3200);
}
window.showToast=showToast;

// Compare
function toggleCompare(id){
  if(compare.has(id)) compare.delete(id); else {
    if(compare.size>=3){ showToast('يمكنك مقارنة حتى 3 عقارات فقط'); return; }
    compare.add(id);
  }
  document.getElementById('compareCount').textContent=compare.size;
  document.getElementById('compareBar').classList.toggle('show', compare.size>0);
  renderProperties();
  if(compare.size>0) showToast(compare.has(id)?'تمت الإضافة للمقارنة':'تمت الإزالة من المقارنة');
}
function clearCompare(){ compare.clear(); document.getElementById('compareCount').textContent='0'; document.getElementById('compareBar').classList.remove('show'); renderProperties(); }
window.toggleCompare=toggleCompare;
window.clearCompare=clearCompare;

function contactAbout(id){
  const p=properties.find(x=>x.id===id);
  const text=`مرحبا، أرغب بالاستفسار عن: ${p.title} — ${p.priceTxt||p.price} في ${p.area}`;
  window.open(`https://wa.me/971588660330?text=${encodeURIComponent(text)}`,'_blank');
}
window.contactAbout=contactAbout;

function openBrochure(name){ showToast(`جاري تحميل بروشور ${name}...`); setTimeout(()=>showToast('تم إرسال البروشور إلى واتسابك'),1200); }
window.openBrochure=openBrochure;

function toggleLang(e){ e.preventDefault(); showToast('English version coming soon — النسخة الإنجليزية قريباً'); }
window.toggleLang=toggleLang;

// Type cards filter
document.querySelectorAll('.type-card').forEach(c=>{
  c.addEventListener('click', e=>{
    e.preventDefault();
    const t=c.dataset.type;
    document.getElementById('typeFilter').value=t;
    searchState.type=t;
    searchState.listing='buy';
    currentTab='buy';
    document.querySelectorAll('#propertyTabs .pill').forEach(p=>p.classList.toggle('active',p.dataset.tab==='buy'));
    document.querySelectorAll('.search-tabs .tab').forEach(p=>p.classList.toggle('active',p.dataset.filter==='buy'));
    visibleCount=6;
    renderProperties();
    document.getElementById('properties').scrollIntoView({behavior:'smooth'});
    showToast(`عرض ${t}: ${properties.filter(p=>p.type===t).length} عقار`);
  });
});

// Initial
renderProperties();

// Smooth scroll for nav
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href=a.getAttribute('href');
    if(href.length>1){
      const el=document.querySelector(href);
      if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
    }
  });
});

// Active nav on scroll
const sections=document.querySelectorAll('section[id]');
window.addEventListener('scroll', ()=>{
  let cur='';
  sections.forEach(s=>{
    if(window.scrollY >= s.offsetTop - 120) cur=s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.classList.toggle('active', a.getAttribute('href')===`#${cur}`);
  });
});
