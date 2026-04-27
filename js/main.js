document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navContainer = document.getElementById('nav-container');
  const mobileIcon = document.getElementById('mobile-icon');

  if (mobileMenuBtn && navContainer) {
    mobileMenuBtn.addEventListener('click', () => {
      navContainer.classList.toggle('hidden');
      if (navContainer.classList.contains('hidden')) {
        mobileIcon.setAttribute('icon', 'solar:hamburger-menu-bold-duotone');
      } else {
        mobileIcon.setAttribute('icon', 'solar:close-circle-bold-duotone');
      }
    });
  }

  // Header scroll effect
  const header = document.querySelector('.glass-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Constellation Network Canvas Effect
  const canvas = document.getElementById('constellation-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const mouse = { x: null, y: null, radius: 250 }; 

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    }
    window.addEventListener('resize', resize);

    class Particle {
      constructor(x, y, vx, vy, radius) {
        this.x = x; this.y = y;
        this.vx = vx; this.vy = vy;
        this.radius = radius;
        this.baseColor = 'rgba(14, 165, 233,'; 
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${this.baseColor} 0.5)`;
        ctx.fill();
      }
      update() {
        if (this.x > width || this.x < 0) this.vx = -this.vx;
        if (this.y > height || this.y < 0) this.vy = -this.vy;
        this.x += this.vx;
        this.y += this.vy;
        this.draw();
      }
    }

    function initParticles() {
      particles = [];
      let numberOfParticles = Math.min((width * height) / 15000, 150); 
      for (let i = 0; i < numberOfParticles; i++) {
        let radius = Math.random() * 2 + 0.5;
        let x = Math.random() * (width - radius * 2) + radius;
        let y = Math.random() * (height - radius * 2) + radius;
        let vx = (Math.random() - 0.5) * 0.5; 
        let vy = (Math.random() - 0.5) * 0.5;
        particles.push(new Particle(x, y, vx, vy, radius));
      }
    }

    function animateConstellation() {
      requestAnimationFrame(animateConstellation);
      ctx.clearRect(0, 0, width, height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        
        for (let j = i; j < particles.length; j++) {
          let dx = particles[i].x - particles[j].x;
          let dy = particles[i].y - particles[j].y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(14, 165, 233, ${(1 - distance/120) * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
        
        if (mouse.x != null && mouse.y != null) {
          const rect = canvas.getBoundingClientRect();
          const adjustedMouseX = mouse.x - rect.left;
          const adjustedMouseY = mouse.y - rect.top;

          let dx = particles[i].x - adjustedMouseX;
          let dy = particles[i].y - adjustedMouseY;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - distance/mouse.radius) * 0.4})`; 
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(adjustedMouseX, adjustedMouseY);
            ctx.stroke();
            
            particles[i].x -= dx * 0.003;
            particles[i].y -= dy * 0.003;
          }
        }
      }
    }

    document.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    document.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    setTimeout(() => {
        resize();
        animateConstellation();
    }, 100);
  }

  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el);
  });

  // Flashlight Effect
  document.querySelectorAll('.flashlight-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 3D Tilt Effect
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10; 
      const rotateY = ((x - centerX) / centerX) * 10;
      
      card.style.setProperty('--rotateX', `${rotateX}deg`);
      card.style.setProperty('--rotateY', `${rotateY}deg`);
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rotateX', `0deg`);
      card.style.setProperty('--rotateY', `0deg`);
    });
  });

  // Text Reveal Logic
  document.querySelectorAll('.text-reveal-up').forEach(el => {
    const text = el.innerText;
    el.innerHTML = '';
    text.split(' ').forEach((word, wordIndex) => {
      const wordSpan = document.createElement('span');
      wordSpan.style.display = 'inline-block';
      wordSpan.style.whiteSpace = 'pre';
      word.split('').forEach((char, charIndex) => {
        const charSpan = document.createElement('span');
        charSpan.innerText = char;
        charSpan.style.animationDelay = `${(wordIndex * 0.1) + (charIndex * 0.03)}s`;
        if(!el.classList.contains('animate')) {
            charSpan.style.animationPlayState = 'paused';
        }
        wordSpan.appendChild(charSpan);
      });
      el.appendChild(wordSpan);
      el.appendChild(document.createTextNode(' '));
    });
  });

  const textObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('span > span').forEach(s => s.style.animationPlayState = 'running');
        textObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.text-reveal-up').forEach(el => textObserver.observe(el));
});
