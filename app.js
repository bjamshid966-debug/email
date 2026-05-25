(function() {
  "use strict";(function() {
  "use strict";

  const emailInput = document.getElementById('emailInput');
  const passwordInput = document.getElementById('passwordInput');
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const forgotBtn = document.getElementById('forgotBtn');
  const togglePassword = document.getElementById('togglePasswordBtn');
  const sacredForm = document.getElementById('sacredForm');
  const soundActivate = document.getElementById('soundActivate');
  const ambienceAudio = document.getElementById('templeAmbience');
  
  const customCursor = document.querySelector('.custom-cursor');
  
  const passwordParticleContainer = document.getElementById('passwordParticles');
  
  const dustCanvas = document.getElementById('dustCanvas');
  let ctx;
  let dustParticles = [];
  
  let audioEnabled = false;
  
  if (customCursor) {
    document.addEventListener('mousemove', (e) => {
      customCursor.style.left = e.clientX + 'px';
      customCursor.style.top = e.clientY + 'px';
    });
    
    const interactiveElements = document.querySelectorAll('button, input, .golden-pylon, .obsidian-altar, .mystic-text-link, .ancient-eye');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        customCursor.style.transform = 'translate(-50%, -50%) scale(1.4)';
        customCursor.style.borderColor = '#ffcc66';
        customCursor.style.boxShadow = '0 0 25px #ffaa33';
      });
      el.addEventListener('mouseleave', () => {
        customCursor.style.transform = 'translate(-50%, -50%) scale(1)';
        customCursor.style.borderColor = '#deb887';
        customCursor.style.boxShadow = '0 0 15px gold';
      });
    });
  }
  
  function initDustParticles() {
    if (!dustCanvas) return;
    dustCanvas.width = window.innerWidth;
    dustCanvas.height = window.innerHeight;
    ctx = dustCanvas.getContext('2d');
    
    const particleCount = 140;
    for (let i = 0; i < particleCount; i++) {
      dustParticles.push({
        x: Math.random() * dustCanvas.width,
        y: Math.random() * dustCanvas.height,
        radius: Math.random() * 3 + 1.2,
        alpha: Math.random() * 0.4 + 0.1,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: Math.random() * 0.3 + 0.1,
        color: `rgba(210, 160, 80, ${Math.random() * 0.4})`
      });
    }
    animateDust();
  }
  
  function animateDust() {
    if (!ctx || !dustCanvas) return;
    ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
    for (let p of dustParticles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha * 0.6})`;
      ctx.fill();
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x > dustCanvas.width) p.x = 0;
      if (p.x < 0) p.x = dustCanvas.width;
      if (p.y > dustCanvas.height) p.y = 0;
      if (p.y < 0) p.y = dustCanvas.height;
    }
    requestAnimationFrame(animateDust);
  }
  
  window.addEventListener('resize', () => {
    if (dustCanvas) {
      dustCanvas.width = window.innerWidth;
      dustCanvas.height = window.innerHeight;
    }
  });
  
  function createPasswordParticle(x, y) {
    if (!passwordParticleContainer) return;
    const particle = document.createElement('div');
    particle.className = 'magic-particle';
    particle.style.position = 'absolute';
    particle.style.width = '6px';
    particle.style.height = '6px';
    particle.style.background = 'radial-gradient(circle, #ffd966, #e6b422)';
    particle.style.borderRadius = '50%';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.pointerEvents = 'none';
    particle.style.filter = 'blur(1px)';
    particle.style.boxShadow = '0 0 8px gold';
    particle.style.zIndex = '999';
    passwordParticleContainer.appendChild(particle);
    
    let opacity = 1;
    const interval = setInterval(() => {
      opacity -= 0.08;
      particle.style.opacity = opacity;
      particle.style.transform = `translateY(-${(1-opacity)*15}px)`;
      if (opacity <= 0) {
        clearInterval(interval);
        particle.remove();
      }
    }, 30);
  }
  
  if (passwordInput) {
    passwordInput.addEventListener('input', (e) => {
      const rect = passwordInput.getBoundingClientRect();
      for (let i = 0; i < 3; i++) {
        const randX = Math.random() * rect.width;
        const randY = Math.random() * rect.height;
        createPasswordParticle(randX, randY);
      }
      passwordInput.style.textShadow = '0 0 4px #ffcc55';
      setTimeout(() => { passwordInput.style.textShadow = 'none'; }, 200);
    });
  }
  
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      togglePassword.style.opacity = '1';
      togglePassword.style.filter = 'drop-shadow(0 0 6px gold)';
      setTimeout(() => {
        togglePassword.style.filter = 'drop-shadow(0 0 0px)';
      }, 300);
    });
  }
  
  function createAncientFlash(button) {
    const flash = document.createElement('div');
    flash.style.position = 'absolute';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100%';
    flash.style.height = '100%';
    flash.style.background = 'radial-gradient(circle, #ffdf80, transparent)';
    flash.style.pointerEvents = 'none';
    flash.style.opacity = '0.8';
    flash.style.animation = 'magicFlash 0.35s ease-out';
    button.style.position = 'relative';
    button.appendChild(flash);
    setTimeout(() => flash.remove(), 350);
  }
  
  function handleLogin(e) {
    e.preventDefault();
    const email = emailInput ? emailInput.value : '';
    const password = passwordInput ? passwordInput.value : '';
    
    if (loginBtn) createAncientFlash(loginBtn);
    
    showAncientNotification(`𓀀 Attempting to open the Sacred Archive... 𓀁`, 'gold');
    if (email.trim() === '' || password.trim() === '') {
      setTimeout(() => showAncientNotification(`⚠️ THE SEALS ARE INCOMPLETE. OFFER YOUR SCRIBE AND KEY. ⚠️`, 'fire'), 800);
    } else {
      setTimeout(() => showAncientNotification(`✨ The portal resonates... Welcome, chosen one. ✨`, 'success'), 1200);
    }
    if (audioEnabled) playMysticSound();
  }
  
  function handleRegister() {
    if (registerBtn) createAncientFlash(registerBtn);
    showAncientNotification(`𓂀 Inscribe your soul into the stone tablets... REGISTER MODE ACTIVE 𓂀`, 'bronze');
    if (audioEnabled) playMysticSound();
  }
  
  function handleForgot() {
    if (forgotBtn) createAncientFlash(forgotBtn);
    showAncientNotification(`𖤓 The high priests shall send a sacred scroll to your forgotten spirit 𖤓`, 'dust');
  }
  
  function showAncientNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = 'ancient-toast';
    notification.innerHTML = `<span class="toast-symbol">𓋴</span> ${message} <span class="toast-symbol">𓋴</span>`;
    notification.style.position = 'fixed';
    notification.style.bottom = '80px';
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)';
    notification.style.backgroundColor = 'rgba(10, 5, 2, 0.85)';
    notification.style.border = '1px solid #b8860b';
    notification.style.padding = '12px 24px';
    notification.style.fontFamily = "'Cinema Ancient', monospace";
    notification.style.color = '#f7d97c';
    notification.style.letterSpacing = '2px';
    notification.style.fontSize = '0.8rem';
    notification.style.backdropFilter = 'blur(8px)';
    notification.style.zIndex = '9999';
    notification.style.borderRadius = '0px';
    notification.style.boxShadow = '0 0 20px rgba(230,180,50,0.4)';
    notification.style.whiteSpace = 'nowrap';
    if (type === 'fire') notification.style.borderColor = '#ff6633';
    if (type === 'success') notification.style.borderColor = '#e6b422';
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transition = 'opacity 0.8s';
      setTimeout(() => notification.remove(), 900);
    }, 2800);
  }
  
  let audioCtx;
  function playMysticSound() {
    if (!audioEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.value = 180;
      gain.gain.value = 0.2;
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 1.2);
      osc.stop(audioCtx.currentTime + 1.2);
    } catch(e) { console.log("audio init needed"); }
  }
  
  soundActivate.addEventListener('click', () => {
    if (!audioEnabled) {
      audioEnabled = true;
      if (ambienceAudio) {
        ambienceAudio.volume = 0.2;
        ambienceAudio.loop = true;
        ambienceAudio.play().catch(e => console.log("autoplay blocked, but user activated"));
      }
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        audioCtx.resume();
      }
      soundActivate.style.opacity = '1';
      soundActivate.style.boxShadow = '0 0 15px gold';
      showAncientNotification(`𓁈 The sacred resonance awakens... Winds of time echo 𓁈`, 'success');
    } else {
      if (ambienceAudio) {
        ambienceAudio.paused ? ambienceAudio.play() : ambienceAudio.pause();
      }
    }
  });
  
  const inputs = document.querySelectorAll('.ancient-input');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      const parentPlate = input.closest('.engraved-plate');
      if (parentPlate) {
        parentPlate.style.boxShadow = '0 0 20px rgba(230,180,70,0.7), inset 0 0 6px #f3bc5c';
        parentPlate.style.borderColor = '#e6b422';
      }
    });
    input.addEventListener('blur', () => {
      const parentPlate = input.closest('.engraved-plate');
      if (parentPlate) {
        parentPlate.style.boxShadow = 'inset 0 0 12px rgba(0,0,0,0.6), 0 6px 12px rgba(0,0,0,0.4)';
        parentPlate.style.borderColor = '#7a5a2e';
      }
    });
  });
  
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.92) {
      const particleGlow = document.createElement('div');
      particleGlow.className = 'hover-dust';
      particleGlow.style.position = 'fixed';
      particleGlow.style.left = e.clientX + 'px';
      particleGlow.style.top = e.clientY + 'px';
      particleGlow.style.width = '5px';
      particleGlow.style.height = '5px';
      particleGlow.style.background = '#ffcf77';
      particleGlow.style.borderRadius = '50%';
      particleGlow.style.filter = 'blur(2px)';
      particleGlow.style.pointerEvents = 'none';
      particleGlow.style.zIndex = '10000';
      particleGlow.style.opacity = '0.5';
      document.body.appendChild(particleGlow);
      setTimeout(() => particleGlow.remove(), 400);
    }
  });
  
  document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    const bg = document.querySelector('.ancient-bg');
    if (bg) {
      bg.style.transform = `translate(${moveX}px, ${moveY}px)`;
      bg.style.transition = 'transform 0.2s ease-out';
    }
  });
  
  setInterval(() => {
    const symbols = document.querySelectorAll('.glowing-symbol, .metal-text');
    symbols.forEachvb(sym => {
      if (Math.random() > 0.7) {
        sym.style.textShadow = '0 0 12px #ffaa44';
        setTimeout(() => sym.style.textShadow = '0 0 4px #e6b422', 300);
      }
    });
  }, 1800);
  
  if (loginBtn && sacredForm) {
    sacredForm.addEventListener('submit', handleLogin);
  } else if (loginBtn) {
    loginBtn.addEventListener('click', handleLogin);
  }
  if (registerBtn) registerBtn.addEventListener('click', handleRegister);
  if (forgotBtn) forgotBtn.addEventListener('click', handleForgot);
  
  if (passwordInput) {
    passwordInput.addEventListener('keydown', () => {
      const rect = passwordInput.getBoundingClientRect();
      for (let i=0;i<2;i++) createPasswordParticle(rect.width * Math.random(), rect.height * Math.random());
    });
  }
  
  initDustParticles();
  
  const style = document.createElement('style');
  style.textContent = `
    .ancient-toast { font-weight: bold; backdrop-filter: blur(8px); transition: opacity 0.5s; white-space: nowrap; z-index: 10000; }
    @media (max-width: 700px) { .ancient-toast { white-space: normal; font-size: 0.7rem; width: 80vw; text-align: center; } }
    .magic-particle { animation: floatParticle 0.5s forwards; pointer-events: none; }
    @keyframes floatParticle { 0% { opacity: 0.9; transform: translateY(0px); } 100% { opacity: 0; transform: translateY(-30px); } }
    .hover-dust { animation: fadeOut 0.6s forwards; }
    @keyframes fadeOut { to { opacity: 0; transform: scale(2); } }
    .golden-pylon:active { transform: scale(0.98); }
  `;
  document.head.appendChild(style);
  
  console.log('𓀀 Sacred Portal Initialized. The Archive awakens... 𓀀');
})();

  const emailInput = document.getElementById('emailInput');
  const passwordInput = document.getElementById('passwordInput');
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const forgotBtn = document.getElementById('forgotBtn');
  const togglePassword = document.getElementById('togglePasswordBtn');
  const sacredForm = document.getElementById('sacredForm');
  const soundActivate = document.getElementById('soundActivate');
  const ambienceAudio = document.getElementById('templeAmbience');
  
  const customCursor = document.querySelector('.custom-cursor');
  
  const passwordParticleContainer = document.getElementById('passwordParticles');
  
  const dustCanvas = document.getElementById('dustCanvas');
  let ctx;
  let dustParticles = [];
  
  let audioEnabled = false;
  
  if (customCursor) {
    document.addEventListener('mousemove', (e) => {
      customCursor.style.left = e.clientX + 'px';
      customCursor.style.top = e.clientY + 'px';
    });
    
    const interactiveElements = document.querySelectorAll('button, input, .golden-pylon, .obsidian-altar, .mystic-text-link, .ancient-eye');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        customCursor.style.transform = 'translate(-50%, -50%) scale(1.4)';
        customCursor.style.borderColor = '#ffcc66';
        customCursor.style.boxShadow = '0 0 25px #ffaa33';
      });
      el.addEventListener('mouseleave', () => {
        customCursor.style.transform = 'translate(-50%, -50%) scale(1)';
        customCursor.style.borderColor = '#deb887';
        customCursor.style.boxShadow = '0 0 15px gold';
      });
    });
  }
  
  function initDustParticles() {
    if (!dustCanvas) return;
    dustCanvas.width = window.innerWidth;
    dustCanvas.height = window.innerHeight;
    ctx = dustCanvas.getContext('2d');
    
    const particleCount = 140;
    for (let i = 0; i < particleCount; i++) {
      dustParticles.push({
        x: Math.random() * dustCanvas.width,
        y: Math.random() * dustCanvas.height,
        radius: Math.random() * 3 + 1.2,
        alpha: Math.random() * 0.4 + 0.1,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: Math.random() * 0.3 + 0.1,
        color: `rgba(210, 160, 80, ${Math.random() * 0.4})`
      });
    }
    animateDust();
  }
  
  function animateDust() {
    if (!ctx || !dustCanvas) return;
    ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
    for (let p of dustParticles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha * 0.6})`;
      ctx.fill();
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x > dustCanvas.width) p.x = 0;
      if (p.x < 0) p.x = dustCanvas.width;
      if (p.y > dustCanvas.height) p.y = 0;
      if (p.y < 0) p.y = dustCanvas.height;
    }
    requestAnimationFrame(animateDust);
  }
  
  window.addEventListener('resize', () => {
    if (dustCanvas) {
      dustCanvas.width = window.innerWidth;
      dustCanvas.height = window.innerHeight;
    }
  });
  
  function createPasswordParticle(x, y) {
    if (!passwordParticleContainer) return;
    const particle = document.createElement('div');
    particle.className = 'magic-particle';
    particle.style.position = 'absolute';
    particle.style.width = '6px';
    particle.style.height = '6px';
    particle.style.background = 'radial-gradient(circle, #ffd966, #e6b422)';
    particle.style.borderRadius = '50%';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.pointerEvents = 'none';
    particle.style.filter = 'blur(1px)';
    particle.style.boxShadow = '0 0 8px gold';
    particle.style.zIndex = '999';
    passwordParticleContainer.appendChild(particle);
    
    let opacity = 1;
    const interval = setInterval(() => {
      opacity -= 0.08;
      particle.style.opacity = opacity;
      particle.style.transform = `translateY(-${(1-opacity)*15}px)`;
      if (opacity <= 0) {
        clearInterval(interval);
        particle.remove();
      }
    }, 30);
  }
  
  if (passwordInput) {
    passwordInput.addEventListener('input', (e) => {
      const rect = passwordInput.getBoundingClientRect();
      for (let i = 0; i < 3; i++) {
        const randX = Math.random() * rect.width;
        const randY = Math.random() * rect.height;
        createPasswordParticle(randX, randY);
      }
      passwordInput.style.textShadow = '0 0 4px #ffcc55';
      setTimeout(() => { passwordInput.style.textShadow = 'none'; }, 200);
    });
  }
  
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      togglePassword.style.opacity = '1';
      togglePassword.style.filter = 'drop-shadow(0 0 6px gold)';
      setTimeout(() => {
        togglePassword.style.filter = 'drop-shadow(0 0 0px)';
      }, 300);
    });
  }
  
  function createAncientFlash(button) {
    const flash = document.createElement('div');
    flash.style.position = 'absolute';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100%';
    flash.style.height = '100%';
    flash.style.background = 'radial-gradient(circle, #ffdf80, transparent)';
    flash.style.pointerEvents = 'none';
    flash.style.opacity = '0.8';
    flash.style.animation = 'magicFlash 0.35s ease-out';
    button.style.position = 'relative';
    button.appendChild(flash);
    setTimeout(() => flash.remove(), 350);
  }
  
  function handleLogin(e) {
    e.preventDefault();
    const email = emailInput ? emailInput.value : '';
    const password = passwordInput ? passwordInput.value : '';
    
    if (loginBtn) createAncientFlash(loginBtn);
    
    showAncientNotification(`𓀀 Attempting to open the Sacred Archive... 𓀁`, 'gold');
    if (email.trim() === '' || password.trim() === '') {
      setTimeout(() => showAncientNotification(`⚠️ THE SEALS ARE INCOMPLETE. OFFER YOUR SCRIBE AND KEY. ⚠️`, 'fire'), 800);
    } else {
      setTimeout(() => showAncientNotification(`✨ The portal resonates... Welcome, chosen one. ✨`, 'success'), 1200);
    }
    if (audioEnabled) playMysticSound();
  }
  
  function handleRegister() {
    if (registerBtn) createAncientFlash(registerBtn);
    showAncientNotification(`𓂀 Inscribe your soul into the stone tablets... REGISTER MODE ACTIVE 𓂀`, 'bronze');
    if (audioEnabled) playMysticSound();
  }
  
  function handleForgot() {
    if (forgotBtn) createAncientFlash(forgotBtn);
    showAncientNotification(`𖤓 The high priests shall send a sacred scroll to your forgotten spirit 𖤓`, 'dust');
  }
  
  function showAncientNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = 'ancient-toast';
    notification.innerHTML = `<span class="toast-symbol">𓋴</span> ${message} <span class="toast-symbol">𓋴</span>`;
    notification.style.position = 'fixed';
    notification.style.bottom = '80px';
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)';
    notification.style.backgroundColor = 'rgba(10, 5, 2, 0.85)';
    notification.style.border = '1px solid #b8860b';
    notification.style.padding = '12px 24px';
    notification.style.fontFamily = "'Cinema Ancient', monospace";
    notification.style.color = '#f7d97c';
    notification.style.letterSpacing = '2px';
    notification.style.fontSize = '0.8rem';
    notification.style.backdropFilter = 'blur(8px)';
    notification.style.zIndex = '9999';
    notification.style.borderRadius = '0px';
    notification.style.boxShadow = '0 0 20px rgba(230,180,50,0.4)';
    notification.style.whiteSpace = 'nowrap';
    if (type === 'fire') notification.style.borderColor = '#ff6633';
    if (type === 'success') notification.style.borderColor = '#e6b422';
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transition = 'opacity 0.8s';
      setTimeout(() => notification.remove(), 900);
    }, 2800);
  }
  
  let audioCtx;
  function playMysticSound() {
    if (!audioEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.value = 180;
      gain.gain.value = 0.2;
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 1.2);
      osc.stop(audioCtx.currentTime + 1.2);
    } catch(e) { console.log("audio init needed"); }
  }
  
  soundActivate.addEventListener('click', () => {
    if (!audioEnabled) {
      audioEnabled = true;
      if (ambienceAudio) {
        ambienceAudio.volume = 0.2;
        ambienceAudio.loop = true;
        ambienceAudio.play().catch(e => console.log("autoplay blocked, but user activated"));
      }
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        audioCtx.resume();
      }
      soundActivate.style.opacity = '1';
      soundActivate.style.boxShadow = '0 0 15px gold';
      showAncientNotification(`𓁈 The sacred resonance awakens... Winds of time echo 𓁈`, 'success');
    } else {
      if (ambienceAudio) {
        ambienceAudio.paused ? ambienceAudio.play() : ambienceAudio.pause();
      }
    }
  });
  
  const inputs = document.querySelectorAll('.ancient-input');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      const parentPlate = input.closest('.engraved-plate');
      if (parentPlate) {
        parentPlate.style.boxShadow = '0 0 20px rgba(230,180,70,0.7), inset 0 0 6px #f3bc5c';
        parentPlate.style.borderColor = '#e6b422';
      }
    });
    input.addEventListener('blur', () => {
      const parentPlate = input.closest('.engraved-plate');
      if (parentPlate) {
        parentPlate.style.boxShadow = 'inset 0 0 12px rgba(0,0,0,0.6), 0 6px 12px rgba(0,0,0,0.4)';
        parentPlate.style.borderColor = '#7a5a2e';
      }
    });
  });
  
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.92) {
      const particleGlow = document.createElement('div');
      particleGlow.className = 'hover-dust';
      particleGlow.style.position = 'fixed';
      particleGlow.style.left = e.clientX + 'px';
      particleGlow.style.top = e.clientY + 'px';
      particleGlow.style.width = '5px';
      particleGlow.style.height = '5px';
      particleGlow.style.background = '#ffcf77';
      particleGlow.style.borderRadius = '50%';
      particleGlow.style.filter = 'blur(2px)';
      particleGlow.style.pointerEvents = 'none';
      particleGlow.style.zIndex = '10000';
      particleGlow.style.opacity = '0.5';
      document.body.appendChild(particleGlow);
      setTimeout(() => particleGlow.remove(), 400);
    }
  });
  
  document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    const bg = document.querySelector('.ancient-bg');
    if (bg) {
      bg.style.transform = `translate(${moveX}px, ${moveY}px)`;
      bg.style.transition = 'transform 0.2s ease-out';
    }
  });
  
  setInterval(() => {
    const symbols = document.querySelectorAll('.glowing-symbol, .metal-text');
    symbols.forEach(sym => {
      if (Math.random() > 0.7) {
        sym.style.textShadow = '0 0 12px #ffaa44';
        setTimeout(() => sym.style.textShadow = '0 0 4px #e6b422', 300);
      }
    });
  }, 1800);
  
  if (loginBtn && sacredForm) {
    sacredForm.addEventListener('submit', handleLogin);
  } else if (loginBtn) {
    loginBtn.addEventListener('click', handleLogin);
  }
  if (registerBtn) registerBtn.addEventListener('click', handleRegister);
  if (forgotBtn) forgotBtn.addEventListener('click', handleForgot);
  
  if (passwordInput) {
    passwordInput.addEventListener('keydown', () => {
      const rect = passwordInput.getBoundingClientRect();
      for (let i=0;i<2;i++) createPasswordParticle(rect.width * Math.random(), rect.height * Math.random());
    });
  }
  
  initDustParticles();
  
  const style = document.createElement('style');
  style.textContent = `
    .ancient-toast { font-weight: bold; backdrop-filter: blur(8px); transition: opacity 0.5s; white-space: nowrap; z-index: 10000; }
    @media (max-width: 700px) { .ancient-toast { white-space: normal; font-size: 0.7rem; width: 80vw; text-align: center; } }
    .magic-particle { animation: floatParticle 0.5s forwards; pointer-events: none; }
    @keyframes floatParticle { 0% { opacity: 0.9; transform: translateY(0px); } 100% { opacity: 0; transform: translateY(-30px); } }
    .hover-dust { animation: fadeOut 0.6s forwards; }
    @keyframes fadeOut { to { opacity: 0; transform: scale(2); } }
    .golden-pylon:active { transform: scale(0.98); }
  `;
  document.head.appendChild(style);
  
  console.log('𓀀 Sacred Portal Initialized. The Archive awakens... 𓀀');
})();