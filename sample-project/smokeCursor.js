const canvas = document.getElementById("smoke-canvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];

window.addEventListener("mousemove", (e) => {
  for(let i = 0; i < 5; i++){
    particles.push({
      x: e.clientX,
      y: e.clientY,
      size: Math.random() * 20,
      alpha: 1,
      dx: (Math.random() - 0.5) * 2,
      dy: (Math.random() - 0.5) * 2
    });
  }
});

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach((p, index) => {
    p.x += p.dx;
    p.y += p.dy;
    p.alpha -= 0.01;

    ctx.beginPath();
    ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
    ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
    ctx.fill();

    if(p.alpha <= 0){
      particles.splice(index,1);
    }
  });

  requestAnimationFrame(animate);
}

animate();