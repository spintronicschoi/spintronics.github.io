(() => {
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const memberPage = ['members.html', 'current-members.html', 'former-members.html'].includes(file);
  const active = name => file === name ? ' active' : '';

  const nav = document.querySelector('.navbar');
  if (nav) {
    nav.innerHTML = `
      <a class="brand" href="index.html" aria-label="Quantum-material Spintronics Group home">
        <span class="brand-mark">KIST</span>
        <span>Quantum-material Spintronics<small>Research Group</small></span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation">☰</button>
      <div class="nav-links" id="primary-nav">
        <a class="nav-link${active('index.html')}" href="index.html">Home</a>
        <a class="nav-link${active('research.html')}" href="research.html">Research</a>
        <div class="nav-item${memberPage ? ' active' : ''}">
          <button class="nav-trigger" type="button" aria-expanded="false">Members</button>
          <div class="submenu">
            <a class="nav-link${active('members.html')}" href="members.html">Overview</a>
            <a class="nav-link${active('current-members.html')}" href="current-members.html">Current Members</a>
            <a class="nav-link${active('former-members.html')}" href="former-members.html">Former Members</a>
          </div>
        </div>
        <a class="nav-link${active('gallery.html')}" href="gallery.html">Gallery</a>
        <a class="nav-link${active('publications.html')}" href="publications.html">Publications</a>
        <a class="nav-link${active('contact.html')}" href="contact.html">Contact</a>
      </div>`;

    const toggle = nav.querySelector('.nav-toggle');
    const links = nav.querySelector('.nav-links');
    const member = nav.querySelector('.nav-item');
    const trigger = nav.querySelector('.nav-trigger');
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = open ? '×' : '☰';
    });
    trigger.addEventListener('click', () => {
      const open = member.classList.toggle('open');
      trigger.setAttribute('aria-expanded', open);
      member.querySelector('.submenu').classList.toggle('force-open', open);
    });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target)) {
        links.classList.remove('open');
        member.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        trigger.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      }
    });
  }

  document.querySelectorAll('.news li').forEach(item => {
    const match = item.textContent.trim().match(/^(\d{4}\.\d{2})\s*/);
    if (match) {
      item.dataset.date = match[1];
      const first = item.firstChild;
      if (first?.nodeType === Node.TEXT_NODE) first.textContent = first.textContent.replace(/^\s*\d{4}\.\d{2}\s*/, '');
    }
  });

  document.querySelectorAll('a[target="_blank"]').forEach(a => a.rel = 'noopener noreferrer');
  const footer = document.querySelector('footer');
  if (footer) footer.innerHTML = `© ${new Date().getFullYear()} Quantum-material Spintronics Group @ KIST<br><a href="mailto:junwoo@kist.re.kr">junwoo@kist.re.kr</a> · Seoul, Republic of Korea`;
})();
