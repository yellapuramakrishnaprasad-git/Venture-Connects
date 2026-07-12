  /* ============ PASSWORD VISIBILITY ============ */
  function togglePassword(){
    const field = document.getElementById('password');
    const icon = document.querySelector('.toggle-password');
    if(field.type === 'password'){ field.type = 'text'; icon.textContent = '🙈'; }
    else { field.type = 'password'; icon.textContent = '👁'; }
  }

  /* ============ TOASTS ============ */
  function showToast(message, type = 'success'){
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  /* ============ SECTION NAVIGATION ============ */
  const allSections = ['home','entrepreneur','investor','interests','searching','matchings'];

  function showSection(id){
    allSections.forEach(s => document.getElementById(s).style.display = (s === id ? 'block' : 'none'));
    document.querySelectorAll('.menu a').forEach(a => a.classList.remove('active'));
    const link = document.querySelector(`.menu a[href="#${id}"]`);
    if(link) link.classList.add('active');
    if(id === 'searching') syncInterestFilters();
    if(id === 'matchings') renderMatches();
    window.scrollTo({ top:0, behavior:'smooth' });
  }

  document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', function(e){
      e.preventDefault();
      showSection(this.getAttribute('href').substring(1));
      closeMobileMenu();
    });
  });

  /* ============ MOBILE MENU ============ */
  function toggleMobileMenu(){
    const menu = document.querySelector('nav.menu');
    const btn = document.getElementById('menuToggle');
    const open = menu.classList.toggle('mobile-open');
    btn.classList.toggle('open', open);
  }
  function closeMobileMenu(){
    document.querySelector('nav.menu').classList.remove('mobile-open');
    document.getElementById('menuToggle').classList.remove('open');
  }

  /* ============ UNIFIED AUTH (login / signup) ============ */
  let selectedRole = null;
  let authMode = 'login';

  function setAuthMode(mode){
    authMode = mode;
    document.getElementById('tabLogin').classList.toggle('active', mode === 'login');
    document.getElementById('tabSignup').classList.toggle('active', mode === 'signup');
    document.getElementById('nameField').style.display = mode === 'signup' ? 'block' : 'none';
    document.getElementById('authSubtext').textContent = mode === 'signup'
      ? 'Tell us which side of the table you sit on'
      : 'Log in to your Venture Connects account';
    document.getElementById('authSubmitBtn').textContent = mode === 'signup' ? 'Create account' : 'Log in';
    document.getElementById('authToggleText').innerHTML = mode === 'signup'
      ? 'Already have an account? <a onclick="setAuthMode(\'login\')">Log in</a>'
      : 'New here? <a onclick="setAuthMode(\'signup\')">Create an account</a>';
  }

  function openAuth(mode, role){
    showSection('home');
    setAuthMode(mode);
    if(role){
      const btn = document.querySelector(`.role-buttons button:${role === 'entrepreneur' ? 'first-child' : 'last-child'}`);
      selectRole(role, btn);
    }
    setTimeout(() => {
      document.getElementById('authCard').scrollIntoView({ behavior:'smooth', block:'center' });
    }, 60);
  }

  function selectRole(role, btnEl){
    selectedRole = role;
    document.getElementById('roleButtons').classList.remove('error');
    document.querySelectorAll('.role-buttons button').forEach(btn => {
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-ghost');
    });
    if(btnEl){
      btnEl.classList.remove('btn-ghost');
      btnEl.classList.add('btn-primary');
    }
  }

  document.getElementById('authForm').addEventListener('submit', function(e){
    e.preventDefault();
    if(!selectedRole){
      const roleButtons = document.getElementById('roleButtons');
      roleButtons.classList.add('error', 'shake');
      setTimeout(() => roleButtons.classList.remove('shake'), 400);
      showToast("Select whether you're an entrepreneur or investor first.", 'warn');
      return;
    }
    showToast(authMode === 'signup' ? 'Account created — welcome aboard!' : 'Welcome back!');
    showSection(selectedRole);
  });

  /* ============ DASHBOARD FORMS ============ */
  document.getElementById('entrepreneurUpload').addEventListener('submit', function(e){
    e.preventDefault();
    showToast('Documents uploaded.');
  });
  document.getElementById('entrepreneurInfo').addEventListener('submit', function(e){
    e.preventDefault();
    showToast('Profile saved.');
  });
  document.getElementById('investorProfile').addEventListener('submit', function(e){
    e.preventDefault();
    showToast('Profile updated.');
  });
  document.getElementById('investorTrack').addEventListener('submit', function(e){
    e.preventDefault();
    showToast('Track record saved.');
  });

  /* ============ INTERESTS ============ */
  let userInterests = [];

  document.getElementById('otherCheck').addEventListener('change', function(){
    document.getElementById('otherInput').style.display = this.checked ? 'block' : 'none';
  });

  document.getElementById('interest').addEventListener('submit', function(e){
    e.preventDefault();
    const checked = Array.from(document.querySelectorAll('#interest input[name="interests"]:checked')).map(i => i.value);
    const otherChecked = document.getElementById('otherCheck').checked;
    const otherValue = document.getElementById('otherInput').value.trim();

    userInterests = checked.slice();
    if(otherChecked) userInterests.push('Other');

    if(!userInterests.length){
      showToast('Pick at least one interest to personalize your matches.', 'warn');
      return;
    }

    showToast(otherChecked && otherValue ? `Interests saved — including "${otherValue}."` : 'Interests saved.');
    showSection('searching');
  });

  /* ============ PROFILE DIRECTORY ============ */
  const profiles = [
    { name:"Alice Johnson", type:"innovator", interests:["Health","Technology"], description:"Founder of AI-driven medical diagnostics.", contact:"alice@medtech.com" },
    { name:"Bob Smith", type:"investor", interests:["Business","Technology"], description:"Venture capitalist investing in AI startups.", contact:"bob@investments.com" },
    { name:"Carlos Martinez", type:"innovator", interests:["Health"], description:"Developing wearable devices for remote patient monitoring.", contact:"carlos@wearables.com" },
    { name:"Diana Lee", type:"investor", interests:["Technology","Business"], description:"Funding next-gen fintech and blockchain projects.", contact:"diana@crypto.com" },
    { name:"Ethan Brown", type:"innovator", interests:["Business"], description:"CEO of a startup automating supply chains with AI.", contact:"ethan@supplyai.com" },
    { name:"Fiona Green", type:"investor", interests:["Health","Other"], description:"Angel investor supporting mental health initiatives.", contact:"fiona@healthinvest.com" }
  ];

  function initials(name){ return name.split(' ').map(w => w[0]).join(''); }

  function renderProfiles(filtered = profiles){
    const container = document.getElementById('resultsContainer');
    const noResults = document.getElementById('noResults');
    if(!filtered.length){
      container.innerHTML = '';
      noResults.style.display = 'block';
      return;
    }
    noResults.style.display = 'none';
    container.innerHTML = filtered.map((profile, idx) => `
      <div class="profile-card" style="animation-delay:${idx * 60}ms;">
        <div class="profile-header">
          <div class="profile-avatar" style="background:${profile.type === 'investor' ? 'var(--gold)' : 'var(--emerald)'};">${initials(profile.name)}</div>
          <div>
            <h4>${profile.name}</h4>
            <span class="profile-type ${profile.type === 'investor' ? 'investor-tag' : 'innovator'}">${profile.type}</span>
          </div>
        </div>
        <p class="desc">${profile.description}</p>
        <div class="interests-list">
          ${profile.interests.map(i => `<span class="interest-tag">${i}</span>`).join('')}
        </div>
        <button class="contact-btn" onclick="showToast('Contact request sent to ${profile.name}.')">Contact ${profile.type}</button>
      </div>
    `).join('');
  }

  function filterProfiles(){
    const term = document.getElementById('searchQuery').value.toLowerCase();
    const selected = Array.from(document.querySelectorAll('input[name="interest"]:checked')).map(i => i.value);
    const filtered = profiles.filter(p => {
      const nameMatch = p.name.toLowerCase().includes(term);
      const descMatch = p.description.toLowerCase().includes(term);
      // Empty filter selection means "no restriction" rather than "match nothing"
      const interestMatch = selected.length === 0 ? true : selected.some(i => p.interests.includes(i));
      return (nameMatch || descMatch) && interestMatch;
    });
    renderProfiles(filtered);
  }

  function syncInterestFilters(){
    // Pre-check the filters that match what the person picked on the Interests page
    if(!userInterests.length) return;
    document.querySelectorAll('input[name="interest"]').forEach(cb => {
      cb.checked = userInterests.includes(cb.value);
    });
    filterProfiles();
  }

  document.getElementById('searchQuery').addEventListener('input', filterProfiles);
  document.querySelectorAll('input[name="interest"]').forEach(input => input.addEventListener('change', filterProfiles));
  renderProfiles();

  /* ============ MATCHES ============ */
  function renderMatches(){
    const grid = document.getElementById('matchesGrid');
    const scored = profiles.map(profile => {
      const overlap = profile.interests.filter(i => userInterests.includes(i)).length;
      const base = userInterests.length ? 55 + overlap * 14 : 65;
      const jitter = Math.floor(Math.random() * 10);
      const score = Math.min(99, base + jitter);
      return { ...profile, score };
    }).sort((a, b) => b.score - a.score);

    grid.innerHTML = scored.map((m, idx) => `
      <div class="match-card" style="animation-delay:${idx * 60}ms;">
        <div class="match-score">${m.score}%</div>
        <h4>${m.name}</h4>
        <p>${m.type === 'investor' ? 'Investor' : 'Founder'} · ${m.interests.join(', ')}</p>
      </div>
    `).join('');
  }
  renderMatches();

  /* ============ SCROLL REVEAL (static sections) ============ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ============ STAT COUNT-UP ============ */
  function animateStats(){
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
      const target = parseFloat(el.dataset.target);
      const decimals = el.dataset.decimal ? parseInt(el.dataset.decimal, 10) : 0;
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();
      function tick(now){
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = prefix + value.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
        if(progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  const heroProof = document.querySelector('.hero-proof');
  if(heroProof){
    const statsObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          animateStats();
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    statsObserver.observe(heroProof);
  }
