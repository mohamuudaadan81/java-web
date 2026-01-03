console.log('Golden Portfolio Loaded');
const themes = {
  premium: {
    name: 'premium',
    body: { background: '#050505', color: '#f8fafc' },
    nav: { background: 'rgba(5, 5, 5, 0.8)', color: '#f8fafc', border: 'rgba(212, 175, 55, 0.15)' },
    card: { background: 'rgba(15, 15, 15, 0.6)', color: '#f1f5f9', shadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)' },
    footer: { background: '#030303', color: '#b8860b' },
    accent: {
      primary: 'linear-gradient(135deg, #d4af37, #ffd700)',
      secondary: 'linear-gradient(135deg, #fcc200, #b8860b)',
      glow: 'rgba(212, 175, 55, 0.2)'
    },
    text: { primary: '#ffffff', secondary: '#d4af37', muted: '#b8860b' }
  }
};

let currentTheme = 'premium';

function applyTheme() {
  const theme = themes.premium;
  const root = document.documentElement;

  root.style.setProperty('--border', theme.nav.border);
  root.style.setProperty('--card-bg', theme.card.background);
  root.style.setProperty('--shadow', theme.card.shadow);
  root.style.setProperty('--glow', theme.accent.glow);

  document.body.style.background = theme.body.background;
  document.body.style.color = theme.body.color;

  if (window.nav) {
    window.nav.style.background = theme.nav.background;
    window.nav.style.borderBottom = `1px solid ${theme.nav.border}`;
  }

  if (window.footer) {
    window.footer.style.background = theme.footer.background;
    window.footer.style.color = theme.footer.color;
  }

  const dots = document.getElementById('bgDots');
  if (dots) {
    dots.style.backgroundImage = `radial-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px)`;
    dots.style.backgroundSize = '30px 30px';
  }
}

function showPage(pageName) {
  window.currentPage = pageName;
  const main = document.getElementById('mainContent');
  main.innerHTML = '';

  if (pageName === 'home') showHome();
  else if (pageName === 'assignments') showAssignments();
  else if (pageName === 'about') showAbout();
  else if (pageName === 'contact') showContact();

  updateNavActive();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// GLOBAL STYLES & ANIMATIONS
// ============================================
function setupStyles() {
  const style = document.createElement('style');
  style.innerHTML = `
        :root {
            --spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
            --smooth: cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0); }
            50% { transform: translateY(-20px) rotate(2deg); }
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-8px); }
            75% { transform: translateX(8px); }
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        .fade-in-up { 
            animation: fadeInUp 0.8s var(--smooth) forwards; 
        }
        
        .shake { animation: shake 0.4s ease-in-out; }

        .glass-card {
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 1px solid var(--border);
            background: var(--card-bg);
            box-shadow: var(--shadow);
            transition: all 0.4s var(--spring);
        }

        .btn-hover {
            transition: all 0.4s var(--spring);
        }
        .btn-hover:hover {
            transform: translateY(-4px) scale(1.02);
            filter: brightness(1.2) contrast(1.1);
            box-shadow: 0 15px 30px var(--glow);
        }
        
        #menuBtn { 
            display: none !important; 
            align-items: center; 
            justify-content: center; 
            transition: all 0.3s var(--smooth);
            border: 1px solid var(--border) !important;
            color: #ffd700 !important;
        }
        
        .desktop-nav { display: flex !important; gap: 8px; align-items: center; }
        
        @media (max-width: 768px) {
            .desktop-nav { display: none !important; }
            #menuBtn { display: flex !important; }
            nav > div { padding: 0 20px !important; }
        }

        #mobileMenu a:hover {
            background: var(--glow) !important;
            padding-left: 25px !important;
            color: #ffd700 !important;
        }
        
        ::-webkit-scrollbar-thumb { 
            background: rgba(212, 175, 55, 0.3); 
            border-radius: 20px; 
        }
        ::-webkit-scrollbar-thumb:hover { background: rgba(212, 175, 55, 0.5); }

        .typewriter-cursor {
            border-right: 3px solid #ffd700;
            margin-left: 4px;
            animation: blink 0.8s step-end infinite;
        }
        @keyframes blink { 
            from, to { border-color: transparent; }
            50% { border-color: #ffd700; }
        }
        
        .bento-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            grid-auto-rows: minmax(150px, auto);
            gap: 20px;
        }
        @media (max-width: 900px) {
            .bento-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
            .bento-grid { grid-template-columns: 1fr; }
        }
    `;
  document.head.appendChild(style);
}
setupStyles();

// ============================================
// PAGE RENDERERS (HIGH-END DESIGN)
// ============================================

function showHome() {
  const theme = themes.premium;
  const main = document.getElementById('mainContent');

  const container = document.createElement('div');
  container.className = 'fade-in-up';
  container.style.cssText = 'min-height: calc(100vh - 120px); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 20px; position: relative;';

  const badge = document.createElement('div');
  badge.textContent = 'TECH ARCHITECT';
  badge.style.cssText = `color: #ffd700; font-weight: 800; letter-spacing: 2px; font-size: 12px; margin-bottom: 24px; padding: 8px 20px; background: var(--glow); border-radius: 100px; border: 1px solid var(--border); backdrop-filter: blur(10px);`;

  const h1 = document.createElement('h1');
  h1.style.cssText = `font-size: clamp(48px, 12vw, 100px); font-weight: 900; letter-spacing: -4px; line-height: 0.9; margin-bottom: 24px; color: ${theme.text.primary};`;

  const sub = document.createElement('p');
  sub.textContent = 'Engineering secure network infrastructures and developing high-performance digital solutions with a focus on cyber resilience.';
  sub.style.cssText = `color: ${theme.text.secondary}; font-size: clamp(16px, 2.5vw, 22px); max-width: 700px; line-height: 1.5; margin-bottom: 48px; font-weight: 400;`;

  const txt1 = "I'm ";
  const txt2 = "Mohamuud.";
  let i = 0, j = 0;
  function type() {
    if (i < txt1.length) {
      h1.innerHTML = txt1.substring(0, i + 1) + '<span class="typewriter-cursor"></span>';
      i++;
      setTimeout(type, 60);
    }
    else if (j < txt2.length) {
      h1.innerHTML = txt1 + `<span style="background: ${theme.accent.primary}; -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${txt2.substring(0, j + 1)}</span>` + '<span class="typewriter-cursor"></span>';
      j++;
      setTimeout(type, 100);
    }
    else {
      h1.innerHTML = txt1 + `<span style="background: ${theme.accent.primary}; -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${txt2}</span>`;
    }
  }
  setTimeout(type, 400);

  const btnGroup = document.createElement('div');
  btnGroup.style.cssText = 'display: flex; gap: 20px; flex-wrap: wrap; justify-content: center;';

  const b1 = document.createElement('button');
  b1.className = 'btn-hover';
  b1.innerHTML = 'Work Collection <span style="margin-left: 8px; opacity: 0.6;">→</span>';
  b1.style.cssText = `background: ${theme.accent.primary}; color: #000; border: none; padding: 22px 48px; border-radius: 18px; font-weight: 800; font-size: 16px; cursor: pointer; box-shadow: 0 20px 40px -10px ${theme.accent.glow}; transition: 0.4s;`;
  b1.onclick = () => showPage('assignments');

  const b2 = document.createElement('button');
  b2.className = 'btn-hover';
  b2.textContent = 'Biography';
  b2.style.cssText = `background: var(--card-bg); color: #ffd700; border: 1px solid var(--border); padding: 22px 48px; border-radius: 18px; font-weight: 800; font-size: 16px; cursor: pointer; backdrop-filter: blur(10px); transition: 0.4s;`;
  b2.onclick = () => showPage('about');

  btnGroup.appendChild(b1);
  btnGroup.appendChild(b2);
  container.appendChild(badge);
  container.appendChild(h1);
  container.appendChild(sub);
  container.appendChild(btnGroup);
  main.appendChild(container);
}

function showAbout() {
  const theme = themes.premium;
  const main = document.getElementById('mainContent');
  const page = document.createElement('div');
  page.className = 'fade-in-up';
  page.style.cssText = 'max-width: 1200px; margin: 40px auto; padding: 0 20px;';

  const bento = document.createElement('div');
  bento.className = 'bento-grid';

  // Card 1: Main Identity (Large)
  const identity = document.createElement('div');
  identity.className = 'glass-card';
  identity.style.cssText += 'grid-column: span 3; grid-row: span 2; border-radius: 32px; padding: 48px; display: flex; align-items: center; gap: 40px;';
  identity.innerHTML = `
        <div style="width: 180px; height: 180px; border-radius: 40px; overflow: hidden; border: 4px solid var(--border); box-shadow: 0 20px 40px ${theme.accent.glow};">
            <img src="pro.jpg" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div>
            <h2 style="font-size: 48px; font-weight: 900; color: #fff; margin-bottom: 8px; letter-spacing: -2px;">MOHAMUUD AADAN</h2>
            <p style="color: #ffd700; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;">Professional Forex Trader & Software Engineer</p>
            <div style="margin-top: 24px; display: flex; gap: 12px;">
                <span style="background: var(--glow); padding: 8px 16px; border-radius: 12px; font-size: 12px; border: 1px solid var(--border); color: #ffd700; font-weight: 800;">JUST University</span>
                <span style="background: var(--glow); padding: 8px 16px; border-radius: 12px; font-size: 12px; border: 1px solid var(--border); color: #ffd700; font-weight: 800;">ID: C6240090</span>
            </div>
        </div>
  `;

  // Card 2: Contact Info
  const contact = document.createElement('div');
  contact.className = 'glass-card';
  contact.style.cssText += 'grid-column: span 1; grid-row: span 2; border-radius: 32px; padding: 40px; display: flex; flex-direction: column; justify-content: center;';
  contact.innerHTML = `
        <h3 style="margin-bottom: 30px; font-size: 20px; color: #fff;">Connect</h3>
        <div style="display: flex; flex-direction: column; gap: 20px;">
            <div style="display: flex; align-items: center; gap: 15px;"><div style="width: 38px; height: 38px; background: var(--glow); border-radius: 10px; display: flex; align-items: center; justify-content: center;">✉️</div> <span style="font-size: 13px; color: #94a3b8;">mohamuudaadan81@gmail.com</span></div>
            <div style="display: flex; align-items: center; gap: 15px;"><div style="width: 38px; height: 38px; background: var(--glow); border-radius: 10px; display: flex; align-items: center; justify-content: center;">📱</div> <span style="font-size: 13px; color: #94a3b8;">614941130</span></div>
            <div style="display: flex; align-items: center; gap: 15px;"><div style="width: 38px; height: 38px; background: var(--glow); border-radius: 10px; display: flex; align-items: center; justify-content: center;">🌍</div> <span style="font-size: 13px; color: #94a3b8;">Mogadishu, Somalia</span></div>
        </div>
  `;

  // Card 3: Skills (Medium)
  const skills = document.createElement('div');
  skills.className = 'glass-card';
  skills.style.cssText += 'grid-column: span 2; border-radius: 32px; padding: 40px;';
  skills.innerHTML = `<h3 style="margin-bottom: 24px; font-size: 20px; color: #fff;">Technical Proficiency</h3>`;
  const skillList = [
    { n: 'JavaScript', l: 98, c: '#ffd700' },
    { n: 'Forex Trading', l: 95, c: '#d4af37' },
    { n: 'Market Analysis', l: 90, c: '#fcc200' }
  ];
  skillList.forEach(s => {
    skills.innerHTML += `
        <div style="margin-bottom: 18px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 12px; color: #94a3b8;"><span>${s.n}</span><span>${s.l}%</span></div>
            <div style="height: 6px; background: rgba(255,255,255,0.05); border-radius: 10px; overflow: hidden;">
                <div style="width: ${s.l}%; height: 100%; background: ${s.c}; box-shadow: 0 0 15px ${s.c}88;"></div>
            </div>
        </div>`;
  });

  // Card 4: Quick Bio
  const bio = document.createElement('div');
  bio.className = 'glass-card';
  bio.style.cssText += 'grid-column: span 2; border-radius: 32px; padding: 40px; display: flex; align-items: center;';
  bio.innerHTML = `<p style="color: #94a3b8; line-height: 1.6; font-size: 15px;">Focusing on the intersection of <b>automated trading</b> and <b>full-stack development</b> to build the future of financial technology.</p>`;

  bento.appendChild(identity);
  bento.appendChild(contact);
  bento.appendChild(skills);
  bento.appendChild(bio);
  page.appendChild(bento);
  main.appendChild(page);
}

function showContact() {
  const theme = themes[currentTheme];
  const main = document.getElementById('mainContent');
  const container = document.createElement('div');
  container.className = 'fade-in-up glass-card';
  container.style.cssText += `max-width: 600px; margin: 40px auto; padding: 60px; border-radius: 32px; text-align: center; width: calc(100% - 40px);`;

  container.innerHTML = `
        <h2 style="font-size: 32px; font-weight: 800; margin-bottom: 12px; color: ${theme.text.primary}; letter-spacing: -1px;">Initiate Contact</h2>
        <p style="color: ${theme.text.secondary}; margin-bottom: 48px; font-size: 16px;">Collaborate on projects or inquire about services.</p>
        <form id="contactForm" style="display: flex; flex-direction: column; gap: 24px; text-align: left;">
            <div id="errorMsg" style="color: #ef4444; font-size: 14px; display: none; padding: 12px 16px; border-radius: 12px; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); font-weight: 600;"></div>
            
            <div class="input-group">
                <input type="text" id="cName" placeholder="Full Name" style="width: 100%; padding: 18px 24px; border-radius: 16px; background: rgba(0,0,0,0.02); border: 1px solid var(--border); color: ${theme.text.primary}; outline: none; transition: 0.3s; font-size: 15px;">
            </div>
            
            <div class="input-group">
                <input type="email" id="cEmail" placeholder="Email Address" style="width: 100%; padding: 18px 24px; border-radius: 16px; background: rgba(0,0,0,0.02); border: 1px solid var(--border); color: ${theme.text.primary}; outline: none; transition: 0.3s; font-size: 15px;">
            </div>
            
            <div class="input-group">
                <textarea id="cMsg" placeholder="Your message details..." style="width: 100%; padding: 18px 24px; border-radius: 16px; background: rgba(0,0,0,0.02); border: 1px solid var(--border); color: ${theme.text.primary}; outline: none; height: 160px; resize: none; transition: 0.3s; font-size: 15px; font-family: inherit;"></textarea>
            </div>
            
            <button type="submit" class="btn-hover" style="background: ${theme.accent.primary}; color: white; border: none; padding: 20px; border-radius: 16px; font-weight: 700; cursor: pointer; font-size: 16px; box-shadow: 0 15px 30px ${theme.accent.glow};">Transmit Message <span style="margin-left: 8px;">🚀</span></button>
        </form>
    `;

  main.appendChild(container);

  // Add focus effects via JS since it's hard to do complex CSS focus in inline styles without classes
  const inputs = container.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.onfocus = () => {
      input.style.borderColor = '#ffd700';
      input.style.background = 'rgba(212, 175, 55, 0.05)';
      input.style.boxShadow = `0 0 0 4px ${theme.accent.glow}`;
    };
    input.onblur = () => {
      input.style.borderColor = 'var(--border)';
      input.style.background = 'rgba(0,0,0,0.02)';
      input.style.boxShadow = 'none';
    };
  });

  const form = document.getElementById('contactForm');
  form.onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('cName');
    const email = document.getElementById('cEmail');
    const msg = document.getElementById('cMsg');
    const err = document.getElementById('errorMsg');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let errorMessage = "";

    if (name.value.trim().length < 3) errorMessage = "Valid name required (min 3 chars).";
    else if (!emailRegex.test(email.value.trim())) errorMessage = "Valid email address required.";
    else if (msg.value.trim().length < 10) errorMessage = "Message must be at least 10 characters.";

    if (errorMessage) {
      err.textContent = errorMessage;
      err.style.display = 'block';
      container.classList.add('shake');
      setTimeout(() => container.classList.remove('shake'), 400);

      [name, email, msg].forEach(field => {
        if (field.value.trim() === "") field.style.borderColor = "#ef4444";
      });
    } else {
      err.style.display = 'none';
      const mailtoLink = `mailto:mohamuudaadan81@gmail.com?subject=Portfolio Contact from ${name.value}&body=Message: ${msg.value}`;
      window.location.href = mailtoLink;
    }
  };
}

function showAssignments() {
  const theme = themes[currentTheme];
  const main = document.getElementById('mainContent');
  const page = document.createElement('div');
  page.className = 'fade-in-up';
  page.style.cssText = 'max-width: 1400px; margin: 40px auto; padding: 0 20px;';

  const studio = document.createElement('div');
  studio.className = 'glass-card';
  studio.style.cssText += 'border-radius: 32px; overflow: hidden; display: flex; flex-direction: column; min-height: 700px;';

  // Studio Header
  const header = document.createElement('div');
  header.style.cssText = 'padding: 30px 48px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; background: rgba(212, 175, 55, 0.03);';
  header.innerHTML = `<div><h2 style="font-size: 24px; color: #fff;">Code Studio</h2><p style="font-size: 13px; color: #64748b;">Chapter Review Assets</p></div>`;

  const tabs = document.createElement('div');
  tabs.style.cssText = 'display: flex; gap: 8px;';

  const contentArea = document.createElement('div');
  contentArea.id = 'chapterContentArea';
  contentArea.style.cssText = 'padding: 48px; flex: 1; overflow-y: auto;';

  const chapters = [
    { id: 'ch7', name: 'Modules', color: '#ffd700', icon: '📂' },
    { id: 'ch8', name: 'Visual DOM', color: '#d4af37', icon: '🎨' },
    { id: 'ch9', name: 'Events', color: '#fcc200', icon: '⚡' }
  ];

  chapters.forEach((ch, i) => {
    const btn = document.createElement('button');
    btn.innerHTML = `<span style="margin-right: 8px; font-size: 14px;">${ch.icon}</span> ${ch.name}`;
    btn.style.cssText = `padding: 12px 24px; border-radius: 12px; border: 1px solid transparent; background: transparent; color: #94a3b8; font-weight: 600; cursor: pointer; transition: all 0.3s; font-size: 14px;`;

    btn.onclick = function () {
      tabs.querySelectorAll('button').forEach(b => {
        b.style.background = 'transparent';
        b.style.color = '#94a3b8';
        b.style.borderColor = 'transparent';
        b.style.boxShadow = 'none';
      });
      this.style.background = 'var(--glow)';
      this.style.color = ch.color;
      this.style.borderColor = 'rgba(212, 175, 55, 0.2)';

      document.querySelectorAll('.chapter-content').forEach(c => c.style.display = 'none');
      const target = document.getElementById(ch.id + 'Content');
      if (target) target.style.display = 'grid';
    };
    tabs.appendChild(btn);
  });

  header.appendChild(tabs);
  studio.appendChild(header);
  studio.appendChild(contentArea);
  page.appendChild(studio);

  createChapter7Examples(contentArea);
  createChapter8Examples(contentArea);
  createChapter9Examples(contentArea);

  main.appendChild(page);
  setTimeout(() => tabs.querySelector('button').click(), 100);
}


// ============================================
// CHAPTER 7: OBJECTS EXAMPLES
// ============================================
function createChapter7Examples(container) {
  const div = document.createElement('div');
  div.id = 'ch7Content';
  div.className = 'chapter-content';
  div.style.cssText = 'display: none; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 25px;';

  const examples = [
    { id: 1, title: 'Object Creation', desc: 'Creating a person object.', code: 'const person = { name: "Mohamuud", age: 22 };', output: '{ name: "Mohamuud", age: 22 }' },
    { id: 2, title: 'Property Access', desc: 'Using dot notation.', code: 'const person = { name: "Mohamuud" }; console.log(person.name);', output: '"Mohamuud"' },
    { id: 3, title: 'Object Methods', desc: 'Functions inside objects.', code: 'const user = { greet: () => "Hello!" }; console.log(user.greet());', output: '"Hello!"' },
    { id: 4, title: 'Nested Objects', desc: 'Objects within objects.', code: 'const user = { profile: { id: 101 } };', output: '{ profile: { id: 101 } }' },
    { id: 5, title: 'JSON Stringify', desc: 'Convert object to string.', code: 'const str = JSON.stringify({ id: 1 });', output: '\'{"id":1}\'' },
    { id: 6, title: 'JSON Parse', desc: 'Convert string to object.', code: 'const obj = JSON.parse(\'{"id":1}\');', output: '{ id: 1 }' },
    { id: 7, title: 'Delete Property', desc: 'Removing a property.', code: 'delete person.age;', output: 'true (Property Removed)' },
    { id: 8, title: 'Check Property', desc: 'Using the "in" operator.', code: '"name" in person;', output: 'true' },
    { id: 9, title: 'Object Keys', desc: 'Get all property names.', code: 'Object.keys(person);', output: '["name", "age"]' }
  ];

  renderExamples(div, examples, '#ffd700');
  container.appendChild(div);
}

// ============================================
// CHAPTER 8: DOM EXAMPLES
// ============================================
function createChapter8Examples(container) {
  const div = document.createElement('div');
  div.id = 'ch8Content';
  div.className = 'chapter-content';
  div.style.cssText = 'display: none; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 25px;';

  const examples = [
    { id: 1, title: 'Get Element', desc: 'Select element by ID.', code: 'document.getElementById("myApp");', output: '<div id="myApp">...</div>' },
    { id: 2, title: 'Query Selector', desc: 'Select using CSS selectors.', code: 'document.querySelector(".card");', output: '<div class="card">...</div>' },
    { id: 3, title: 'Change Text', desc: 'Updating textContent.', code: 'element.textContent = "Updated!";', output: '"Updated!"' },
    { id: 4, title: 'Update HTML', desc: 'Updating innerHTML.', code: 'element.innerHTML = "<b>Bold</b>";', output: '"<b>Bold</b>"' },
    { id: 5, title: 'Style Change', desc: 'Modifying inline styles.', code: 'element.style.color = "blue";', output: '"blue"' },
    { id: 6, title: 'Create Element', desc: 'Dynamically creating tags.', code: 'document.createElement("div");', output: 'HTMLDivElement' },
    { id: 7, title: 'Append Child', desc: 'Adding child to parent.', code: 'parent.appendChild(child);', output: 'Child added to DOM' },
    { id: 8, title: 'Class List', desc: 'Adding/Removing classes.', code: 'element.classList.add("active");', output: '["active"]' },
    { id: 9, title: 'Remove Element', desc: 'Deleting an element.', code: 'element.remove();', output: 'Element Removed' }
  ];

  renderExamples(div, examples, '#d4af37');
  container.appendChild(div);
}

// ============================================
// CHAPTER 9: EVENTS EXAMPLES
// ============================================
function createChapter9Examples(container) {
  const div = document.createElement('div');
  div.id = 'ch9Content';
  div.className = 'chapter-content';
  div.style.cssText = 'display: none; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 25px;';

  const examples = [
    { id: 1, title: 'Click Event', desc: 'Handle mouse clicks.', code: 'btn.onclick = () => alert("Clicked!");', output: 'Alert: "Clicked!"' },
    { id: 2, title: 'Mouse Over', desc: 'Detect hover state.', code: 'btn.onmouseover = () => console.log("Hover");', output: '"Hover" logged' },
    { id: 3, title: 'Input Event', desc: 'Monitor typing.', code: 'input.oninput = (e) => console.log(e.target.value);', output: '"typing..."' },
    { id: 4, title: 'Form Submit', desc: 'Handle submissions.', code: 'form.onsubmit = (e) => e.preventDefault();', output: 'Form Reset' },
    { id: 5, title: 'Key Down', desc: 'Detect key presses.', code: 'window.onkeydown = (e) => console.log(e.key);', output: '"Enter"' },
    { id: 6, title: 'Double Click', desc: 'Handle dblclick events.', code: 'img.ondblclick = () => zoom();', output: 'Zoom effect triggered' },
    { id: 7, title: 'Focus Event', desc: 'Detect field focus.', code: 'input.onfocus = () => highlight();', output: 'Highlighted' },
    { id: 8, title: 'Blur Event', desc: 'Detect loss of focus.', code: 'input.onblur = () => reset();', output: 'Reset' },
    { id: 9, title: 'Change Event', desc: 'Monitor value changes.', code: 'select.onchange = () => update();', output: 'Selection Updated' }
  ];

  renderExamples(div, examples, '#fcc200');
  container.appendChild(div);
}


// ============================================
// UNIVERSAL RENDERER
// ============================================
function renderExamples(container, examples, accentColor) {
  const theme = themes[currentTheme];

  examples.forEach(ex => {
    const card = document.createElement('div');
    card.className = 'glass-card fade-in-up';
    card.style.cssText += `padding: 32px; border-radius: 24px; display: flex; flex-direction: column; transition: all 0.4s var(--spring); cursor: default;`;

    card.onmouseover = () => { card.style.transform = 'translateY(-8px)'; card.style.boxShadow = `0 20px 40px ${accentColor}15`; };
    card.onmouseout = () => { card.style.transform = 'translateY(0)'; card.style.boxShadow = 'var(--shadow)'; };

    const title = document.createElement('h4');
    title.textContent = ex.title;
    title.style.cssText = `color: ${theme.text.primary}; margin-bottom: 8px; font-size: 19px; font-weight: 700; letter-spacing: -0.5px;`;

    const desc = document.createElement('p');
    desc.textContent = ex.desc;
    desc.style.cssText = `color: ${theme.text.secondary}; font-size: 14px; margin-bottom: 24px; line-height: 1.5;`;

    const codeBox = document.createElement('div');
    codeBox.style.cssText = `background: rgba(0,0,0,0.25); padding: 18px; border-radius: 14px; font-family: 'JetBrains Mono', 'Consolas', monospace; font-size: 13px; color: ${accentColor}; margin-bottom: 24px; overflow-x: auto; border: 1px solid rgba(255,255,255,0.05); line-height: 1.6;`;
    codeBox.innerHTML = `<code>${ex.code}</code>`;

    const outBox = document.createElement('div');
    outBox.id = `out-${ex.id}-${accentColor}`;
    outBox.style.cssText = 'display: none; padding: 16px; background: rgba(0,0,0,0.3); border-left: 4px solid #fde047; border-radius: 8px; margin-bottom: 20px; font-family: monospace; font-size: 13px; color: #fefce8;';

    const runBtn = document.createElement('button');
    runBtn.textContent = 'Launch Sequence';
    runBtn.className = 'btn-hover';
    runBtn.style.cssText = `width: 100%; padding: 14px; border-radius: 12px; border: 1px solid ${accentColor}; background: ${accentColor}11; color: ${accentColor}; font-weight: 700; cursor: pointer; font-size: 14px;`;

    runBtn.onclick = function () {
      outBox.style.display = 'block';
      outBox.innerHTML = `<span style="color: #fde047; font-weight: 800; margin-right: 8px;">RETURNED:</span> ${ex.output}`;
      outBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(codeBox);
    card.appendChild(outBox);
    card.appendChild(runBtn);
    container.appendChild(card);
  });
}

// ============================================
// INITIALIZATION
// ============================================

document.body.innerHTML = `
    <div id="bgDots" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: -2; pointer-events: none; opacity: 0.5;"></div>
    <div style="position: fixed; top: -15%; right: -15%; width: 70vw; height: 70vw; background: radial-gradient(circle, var(--glow) 0%, transparent 70%); z-index: -1; pointer-events: none; filter: blur(120px); opacity: 0.6;"></div>
    
    <nav style="backdrop-filter: blur(24px) saturate(200%); -webkit-backdrop-filter: blur(24px); padding: 25px 0; position: fixed; width: 100%; top: 0; z-index: 1000; transition: all 0.5s var(--smooth); border-bottom: 1px solid var(--border);">
        <div style="max-width: 1400px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 0 40px;">
            <div onclick="showPage('home')" style="cursor: pointer; font-size: 32px; font-weight: 900; background: linear-gradient(135deg, #d4af37, #ffd700); -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing: -2px;">Mσнα★</div>
            
            <div id="navLinks" class="desktop-nav"></div>
            
            <div style="display: flex; gap: 12px; align-items: center;">
                <button id="menuBtn" onclick="toggleMobileMenu()" style="display: none; width: 42px; height: 42px; border-radius: 12px; border: none; background: var(--glow); color: #ffd700; cursor: pointer; font-size: 20px; align-items: center; justify-content: center;">☰</button>
            </div>
        </div>
        
        <div id="mobileMenu" style="display: none; flex-direction: column; padding: 16px; gap: 8px; backdrop-filter: blur(40px); border: 1px solid var(--border); position: absolute; right: 40px; top: 90px; width: 240px; border-radius: 24px; box-shadow: var(--shadow); background: var(--card-bg); z-index: 1001;"></div>
    </nav>
    
    <main id="mainContent" style="margin-top: 120px; min-height: 85vh;"></main>
    
    <footer id="footer" style="padding: 100px 40px; border-top: 1px solid var(--border); text-align: center;">
        <div style="max-width: 1200px; margin: 0 auto;">
            <div style="font-size: 36px; font-weight: 900; background: linear-gradient(135deg, #d4af37, #ffd700); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 24px; letter-spacing: -2px;">Mσнα★</div>
            <p style="opacity: 0.5; font-size: 14px; font-weight: 600; color: #d4af37;">&copy; 2025 MOHAMUUD AADAN FIIDOW. Crafted with Precision.</p>
        </div>
    </footer>
`;

window.nav = document.querySelector('nav');
window.footer = document.getElementById('footer');

// Build Nav Links
const navItems = ['Home', 'Assignments', 'About', 'Contact'];
navItems.forEach(item => {
  const a = document.createElement('a');
  a.textContent = item;
  a.dataset.page = item.toLowerCase();
  a.style.cssText = 'text-decoration: none; font-size: 14px; font-weight: 700; padding: 12px 24px; border-radius: 14px; transition: 0.3s; cursor: pointer; color: inherit; opacity: 0.7; letter-spacing: 0.5px;';
  a.onmouseover = () => { if (!a.classList.contains('active')) { a.style.opacity = '1'; a.style.background = 'var(--glow)'; a.style.color = '#ffd700'; } };
  a.onmouseout = () => { if (!a.classList.contains('active')) { a.style.opacity = '0.7'; a.style.background = 'transparent'; a.style.color = 'inherit'; } };
  a.onclick = () => showPage(item.toLowerCase());
  document.getElementById('navLinks').appendChild(a);

  const ma = document.createElement('a');
  ma.textContent = item;
  ma.style.cssText = 'text-decoration: none; font-size: 16px; font-weight: 700; padding: 16px 20px; border-radius: 18px; cursor: pointer; color: inherit; display: flex; align-items: center; justify-content: space-between; transition: 0.3s;';
  ma.innerHTML = `${item} <span style="opacity: 0.4;">→</span>`;
  ma.onmouseover = () => { ma.style.background = 'var(--glow)'; ma.style.color = '#ffd700'; };
  ma.onmouseout = () => { ma.style.background = 'transparent'; ma.style.color = 'inherit'; };
  ma.onclick = () => { showPage(item.toLowerCase()); toggleMobileMenu(); };
  document.getElementById('mobileMenu').appendChild(ma);
});

function updateNavActive() {
  document.querySelectorAll('#navLinks a').forEach(a => {
    if (a.dataset.page === currentPage) {
      a.style.opacity = '1';
      a.style.background = 'var(--glow)';
      a.style.color = '#ffd700';
      a.classList.add('active');
    } else {
      a.style.opacity = '0.7';
      a.style.background = 'transparent';
      a.style.color = 'inherit';
      a.classList.remove('active');
    }
  });
}

function toggleMobileMenu() {
  const mm = document.getElementById('mobileMenu');
  const btn = document.getElementById('menuBtn');
  if (mm.style.display === 'none') {
    mm.style.display = 'flex';
    btn.innerHTML = '✕';
  } else {
    mm.style.display = 'none';
    btn.innerHTML = '☰';
  }
}

// Scroll Effect for Nav
window.onscroll = () => {
  if (window.scrollY > 50) {
    window.nav.style.padding = '12px 0';
    window.nav.style.background = themes[currentTheme].nav.background;
  } else {
    window.nav.style.padding = '20px 0';
  }
};

applyTheme(currentTheme);
showPage('home');