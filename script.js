(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile navigation
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  // Project scale slider
  const area = document.querySelector('#area');
  const areaValue = document.querySelector('#area-value');
  const scaleLabel = document.querySelector('#scale-label');
  function updateArea() {
    if (!area || !areaValue || !scaleLabel) return;
    const value = Number(area.value);
    areaValue.textContent = value.toLocaleString('en-IN');
    scaleLabel.textContent = value < 10000 ? 'SMALL SCALE' : value < 50000 ? 'MEDIUM SCALE' : 'LARGE SCALE';
  }
  area?.addEventListener('input', updateArea);
  updateArea();

  // Footer year
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Reading progress indicator
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<span></span>';
  document.body.appendChild(progress);
  const progressBar = progress.querySelector('span');
  let ticking = false;
  function updateScrollProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = percentage + '%';
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollProgress);
      ticking = true;
    }
  }, { passive: true });
  updateScrollProgress();

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealItems = document.querySelectorAll(
      '.section-kicker, .intro-grid > *, .stats > div, .section-heading > *, .service-row, .projects-top > *, .project-card, .process-head > *, .process-grid article, .estimate-copy > *, .estimate-panel, .contact-grid > *'
    );
    revealItems.forEach((element, index) => {
      element.classList.add('reveal');
      if (element.matches('.intro-grid > :first-child,.projects-top > :first-child,.process-head > :first-child')) {
        element.classList.add('from-left');
      }
      if (element.matches('.intro-copy,.projects-top > :last-child,.process-head > :last-child,.estimate-panel,.contact-grid > :last-child')) {
        element.classList.add('from-right');
      }
      if (element.matches('.stats > div,.process-grid article,.service-row')) {
        element.style.setProperty('--reveal-delay', (index % 4) * 90 + 'ms');
      }
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -45px 0px' });
    revealItems.forEach(element => observer.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
  }


  // Scroll-linked building growth and side-by-side project story
  const buildScene = document.querySelector('.build-scene');
  const buildSteps = [...document.querySelectorAll('.build-step')];
  const buildCount = document.querySelector('#build-count');
  const buildLabel = document.querySelector('#build-scene-label');
  const buildLabels = ['SITE PREPARATION', 'STRUCTURAL FRAME', 'FACADE & SERVICES', 'PROJECT COMPLETE'];
  function activateBuildStage(index) {
    if (!buildScene || !buildSteps.length) return;
    const stage = Math.max(0, Math.min(index, buildSteps.length - 1));
    buildScene.dataset.buildStage = String(stage);
    buildSteps.forEach((step, i) => step.classList.toggle('is-active', i === stage));
    if (buildCount) buildCount.textContent = String(stage + 1).padStart(2, '0');
    if (buildLabel) buildLabel.textContent = buildLabels[stage];
  }
  if (buildScene && buildSteps.length) {
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const buildObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) activateBuildStage(Number(entry.target.dataset.buildStep));
        });
      }, {rootMargin: '-38% 0px -38% 0px', threshold: 0});
      buildSteps.forEach(step => buildObserver.observe(step));
    } else {
      activateBuildStage(3);
    }
  }

})();
