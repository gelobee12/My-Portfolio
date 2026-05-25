window.addEventListener('load', () => {   /* wait for full page load */
  const cv = document.getElementById('glow-bg');
  const ctx = cv.getContext('2d');
  let W, H;

  function resize() {
    W = cv.width = cv.offsetWidth;
    H = cv.height = cv.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  const COLOR = [124, 111, 255];

  const orbs = [
    { x: .2,  y: .3,  phase: 0,    sp: .0004  },
    { x: .8,  y: .7,  phase: 2.1,  sp: .0005  },
    { x: .5,  y: .1,  phase: 4.2,  sp: .0006  },
    { x: .15, y: .8,  phase: 1.05, sp: .0003  },
    { x: .85, y: .2,  phase: 3.14, sp: .00045 },
  ];

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const [r, g, b] = COLOR;

    orbs.forEach(o => {
      o.phase += o.sp * 60;
      const pulse = (Math.sin(o.phase) + 1) / 2;
      const cx = (o.x + Math.sin(o.phase * .7) * .12) * W;
      const cy = (o.y + Math.cos(o.phase * .5) * .10) * H;
      const rad = .5 * Math.min(W, H) * (.7 + pulse * .15);
      const alpha = .18 * (.4 + pulse * .6);

      const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grd.addColorStop(0,   `rgba(${r},${g},${b},${alpha})`);
      grd.addColorStop(0.4, `rgba(${r},${g},${b},${alpha * .35})`);
      grd.addColorStop(1,   `rgba(${r},${g},${b},0)`);
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  draw();

});

const heroContent = document.querySelector(".hero-content");
const myImg = document.querySelector(".myimg img");
const navLinks = document.querySelectorAll(".navbar a");

document.addEventListener("click", () => {
  heroContent.classList.add("animate");
  myImg.classList.add("animate");
  navLinks.forEach(link => link.classList.add("animate")); // loops through all navbar links
});

heroContent.addEventListener("click", (e) => {
  e.stopPropagation();
});