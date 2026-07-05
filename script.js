/* ===================================================
   PK Foods — Complete 3D Interactions & Dynamic Elements
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
  init3DHero();
  init3DCardTilt();
});

/* ---------- 3D Hero Motion Effect ---------- */
function init3DHero() {
  const wrap = document.querySelector('.hero-image-3d-wrap');
  const target = document.querySelector('.hero-image-3d');
  if (!wrap || !target) return;

  const maxTilt = 15; // Moderate smooth angle

  wrap.addEventListener('mousemove', (e) => {
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert offsets to percentage limits (-0.5 to 0.5)
    const px = (x / rect.width) - 0.5;
    const py = (y / rect.height) - 0.5;
    
    const rotX = -(py * maxTilt).toFixed(2);
    const rotY = (px * maxTilt).toFixed(2);
    
    target.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.03, 1.03, 1.03)`;
    target.style.boxShadow = `
      ${-rotY * 2}px ${rotX * 2}px 35px rgba(245, 158, 11, 0.3),
      0 15px 35px rgba(245, 158, 11, 0.18)
    `;
  });

  wrap.addEventListener('mouseleave', () => {
    target.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    target.style.boxShadow = '0 10px 25px rgba(245, 158, 11, 0.15)';
  });
}

/* ---------- 3D Restaurant Card Tilt ---------- */
function init3DCardTilt() {
  const cards = document.querySelectorAll('.card-3d-wrap');
  if (!cards.length) return;

  const maxTilt = 12;

  cards.forEach(wrap => {
    const target = wrap.querySelector('.card-3d');
    if (!target) return;

    // Find all card items inside with custom translation settings
    const items = target.querySelectorAll('[data-translate-x], [data-translate-y], [data-translate-z], [data-rotate-x], [data-rotate-y], [data-rotate-z]');

    // Add smooth transition for transform reset/entry
    items.forEach(item => {
      item.style.transition = 'transform 0.25s ease-out';
    });

    wrap.addEventListener('mouseenter', () => {
      // Trigger card item transforms on mouse entry
      items.forEach(item => {
        const tx = item.getAttribute('data-translate-x') || '0';
        const ty = item.getAttribute('data-translate-y') || '0';
        const tz = item.getAttribute('data-translate-z') || '0';
        const rx = item.getAttribute('data-rotate-x') || '0';
        const ry = item.getAttribute('data-rotate-y') || '0';
        const rz = item.getAttribute('data-rotate-z') || '0';
        item.style.transform = `translateX(${tx}px) translateY(${ty}px) translateZ(${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
      });
    });

    wrap.addEventListener('mousemove', (e) => {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;
      
      const rotX = -(py * maxTilt).toFixed(2);
      const rotY = (px * maxTilt).toFixed(2);
      
      target.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
      target.style.boxShadow = `
        ${-rotY * 1.5}px ${rotX * 1.5}px 25px rgba(245, 158, 11, 0.25),
        0 10px 25px rgba(245, 158, 11, 0.15)
      `;
    });

    wrap.addEventListener('mouseleave', () => {
      target.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      target.style.boxShadow = '0 8px 20px rgba(245, 158, 11, 0.12)';
      
      // Reset card items back to flat on mouse leave
      items.forEach(item => {
        item.style.transform = 'translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)';
      });
    });
  });
}
