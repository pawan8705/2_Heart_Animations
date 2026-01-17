// AUTO FLOATING HEARTS
setInterval(()=>{
  const heart=document.createElement("div");
  heart.className="floating-heart";
  heart.innerHTML="❤";
  heart.style.left=Math.random()*window.innerWidth+"px";
  heart.style.bottom="-20px";
  heart.style.fontSize=(10+Math.random()*40)+"px";
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),4000);
},200);

// CURSOR PARTICLES
document.addEventListener("mousemove",(e)=>{
  for(let i=0;i<3;i++){
    const p=document.createElement("div");
    p.className="particle";
    p.style.left=e.clientX+"px";
    p.style.top=e.clientY+"px";
    document.body.appendChild(p);

    const x=(Math.random()-0.5)*50;
    const y=(Math.random()-0.5)*50;

    p.animate([
      {transform:"translate(0,0)",opacity:1},
      {transform:`translate(${x}px,${y}px)`,opacity:0}
    ],{
      duration:600,
      easing:"ease-out"
    });

    setTimeout(()=>p.remove(),600);
  }
});
