(() => {
  const root = document.documentElement;
  root.classList.add('js-enabled');

  const header = document.querySelector('#siteHeader');
  const menuToggle = document.querySelector('#menuToggle');
  const nav = document.querySelector('#primaryNav');
  const progress = document.querySelector('#scrollProgress');
  const navLinks = [...document.querySelectorAll('.nav-link')];

  const closeMenu = () => {
    if (!header || !menuToggle) return;
    header.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'فتح القائمة');
  };

  if (menuToggle && header) {
    menuToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', (event) => {
      if (header.classList.contains('menu-open') && !header.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  const updateScrollState = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
    header?.classList.toggle('is-scrolled', window.scrollY > 18);
    if (progress) progress.style.transform = `scaleX(${amount})`;
  };

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', updateScrollState, { passive: true });

  const quickSearch = document.querySelector('#quickSearch');
  const areaSelect = document.querySelector('#areaSelect');
  const typeSelect = document.querySelector('#typeSelect');
  const goalSelect = document.querySelector('#goalSelect');
  const filterStatus = document.querySelector('#filterStatus');
  const destinationCards = [...document.querySelectorAll('.destination-card')];

  quickSearch?.addEventListener('submit', (event) => {
    event.preventDefault();
    const area = areaSelect?.value || 'all';
    const type = typeSelect?.value || 'all';
    const goal = goalSelect?.value || 'all';
    let visibleCount = 0;

    destinationCards.forEach((card) => {
      const matchesArea = area === 'all' || card.dataset.area === area;
      const matchesType = type === 'all' || card.dataset.type === type;
      const matchesGoal = goal === 'all' || card.dataset.goal === goal;
      const matches = matchesArea && matchesType && matchesGoal;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (filterStatus) {
      filterStatus.textContent = visibleCount
        ? `تظهر الآن ${new Intl.NumberFormat('ar').format(visibleCount)} ${visibleCount === 1 ? 'وجهة' : 'وجهات'} مناسبة لاختياراتك. تواصل معنا لمعرفة التفاصيل الحالية.`
        : 'لا توجد وجهات مطابقة لهذه الاختيارات حالياً. جرّب تغيير نوع العقار أو المنطقة.';
    }

    document.querySelector('#destinations')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  const currentYear = document.querySelector('#currentYear');
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const sectionMap = new Map(
    navLinks
      .map((link) => [document.querySelector(link.getAttribute('href')), link])
      .filter(([section]) => section)
  );
  if ('IntersectionObserver' in window && sectionMap.size) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.remove('is-active'));
        sectionMap.get(entry.target)?.classList.add('is-active');
      });
    }, { rootMargin: '-26% 0px -65% 0px', threshold: 0 });
    sectionMap.forEach((_, section) => navObserver.observe(section));
  }

  document.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      document.querySelectorAll('.faq-item[open]').forEach((otherItem) => {
        if (otherItem !== item) otherItem.open = false;
      });
    });
  });
})();
