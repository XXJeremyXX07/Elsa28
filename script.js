const frases = [
  "4 meses y sigo amándote más que nunca.",
  "Tu sonrisa me da paz y color.",
  "Cada día es mejor porque estás conmigo.",
  "Mil razones para amarte y una sola para elegirte: Elsa.",
  "Quiero mil meses juntos.",
  "Nuestro amor brilla todos los días.",
  "¡Eres el sueño más bonito!",
  "Por siempre juntos.",
  "Elsa & Jeremy = amor infinito.",
];
let fraseInd = 0;
function escribeFrase(txtId, frase, i=0){
  let pastel=["#fd71d1","#fadcaf","#ffd6f2","#fcafb8","#fec089"];
  if(i <= frase.length){
    document.getElementById(txtId).textContent = frase.slice(0,i);
    document.getElementById(txtId).style.color = pastel[Math.floor(Math.abs(Math.sin(i/2))*pastel.length)];
    setTimeout(()=>escribeFrase(txtId,frase,i+1),34+Math.random()*18);
  }
}
function cambiaFrase(){
  let msn = frases[fraseInd];
  escribeFrase("mensaje-onda",msn,0);
  fraseInd = (fraseInd+1)%frases.length;
}
cambiaFrase();
setInterval(cambiaFrase, 2700);
// Sobre animacion
function abreSobre(){
  document.querySelector('.tapa-sobre').style.transform='rotateX(84deg)';
  document.getElementById('carta-secreta').classList.add('carta-visible');
  let fluyen = document.getElementById('fluyen-corazones');
  fluyen.innerHTML='';
  setTimeout(()=>{
    for(let i=0;i<3;i++){
      let cor = document.createElement('span');
      cor.className = 'fluyen-corazon';
      cor.textContent = ['💞','💗','💖'][i];
      fluyen.appendChild(cor);
    }
    if(window.navigator.vibrate) window.navigator.vibrate(120);
  },140);
}
function cierraSobre(){
  document.querySelector('.tapa-sobre').style.transform='rotateX(0deg)';
  document.getElementById('carta-secreta').classList.remove('carta-visible');
  document.getElementById('fluyen-corazones').innerHTML='';
}
const btnSobre = document.getElementById('btnSecreto');
const sobre = document.getElementById('sobre-amor');
let abierto = false;
btnSobre.addEventListener('click',()=>{
  if(!abierto){abreSobre();btnSobre.textContent="Cerrar mensaje 💞";abierto=true;}
  else{cierraSobre();btnSobre.textContent="Descubre mi amor 💌";abierto=false;}
});
sobre.addEventListener('click',()=>btnSobre.click());
document.querySelectorAll('.sweet-polaroid').forEach(pol=>{
  pol.addEventListener('click',()=>{
    const src = pol.querySelector('img').src;
    const alt = pol.querySelector('img').alt;
    const modal = document.createElement('div');
    modal.className = 'modal-polaroid';
    const img = document.createElement('img');
    img.src = src; img.alt = alt; modal.appendChild(img);
    document.body.appendChild(modal);
    modal.addEventListener('click',()=>modal.remove());
  });
});
// Animación de corazones flotantes
const canvasC = document.getElementById("canvas-corazones");
canvasC.width = window.innerWidth;canvasC.height = window.innerHeight;
const ctxC = canvasC.getContext("2d");
let corazones = [];
function dibujaCorazones(){
  ctxC.clearRect(0,0,canvasC.width,canvasC.height);
  corazones.forEach((cor,i)=>{
    ctxC.save();ctxC.globalAlpha=cor.a;ctxC.font = `${cor.size}px serif`;
    ctxC.fillStyle=cor.color;ctxC.translate(cor.x,cor.y);ctxC.rotate(cor.rot);
    ctxC.fillText("💗",0,0);ctxC.restore();
    cor.y -= cor.vel;cor.x += Math.sin(cor.y/33)*1.1;cor.rot += .04+Math.random()*.03;cor.a -= .002;
    if(cor.a < .13) corazones[i] = nuevaCorazon();
    if(cor.y < -30) corazones[i] = nuevaCorazon();
  });requestAnimationFrame(dibujaCorazones);
}
function nuevaCorazon(){
  let colores = ["#fd71d1","#fadcaf","#ffd6f2","#fcafb8","#fec089"];
  return {
    x:Math.random()*canvasC.width,
    y:canvasC.height+Math.random()*30,
    size:Math.random()*15+12,
    color:colores[Math.floor(Math.random()*colores.length)],
    rot:Math.random()*4,
    vel:Math.random()*1.3+0.5,
    a:Math.random()*.9+.11
  }
}
for(let i=0;i<15;i++) corazones.push(nuevaCorazon());
dibujaCorazones();
window.addEventListener("resize",()=>{
  canvasC.width=window.innerWidth;canvasC.height=window.innerHeight;});
document.body.addEventListener('pointermove',e=>{
  corazones.push({x:e.clientX,y:e.clientY+13,size:Math.random()*13+10,color:"#fd71d1",rot:Math.random()*4,vel:Math.random()*1.2+0.31,a:1});
  while(corazones.length>28) corazones.shift();
});
// Burbujas pastel
const canvasB = document.getElementById("canvas-burbujas");
canvasB.width = window.innerWidth;canvasB.height = window.innerHeight;
const ctxB = canvasB.getContext("2d");
let burbujas=[];
for(let i=0;i<10;i++) burbujas.push({x:Math.random()*canvasB.width,y:Math.random()*canvasB.height,r:Math.random()*10+13,vy:Math.random()*1.11+0.23,color:`rgba(${Math.floor(Math.random()*62+250)},${Math.floor(Math.random()*55+169)},${Math.floor(Math.random()*75+234)},.13)`});
function animBurbujas(){
  ctxB.clearRect(0,0,canvasB.width,canvasB.height);
  burbujas.forEach(b=>{ctxB.beginPath();ctxB.arc(b.x,b.y,b.r,0,2*Math.PI);ctxB.fillStyle=b.color;ctxB.fill();
    b.y -= b.vy; b.x += Math.sin(b.y/17)*.74; if(b.y<-b.r){b.x = Math.random()*canvasB.width;b.y = canvasB.height+b.r;}
  });requestAnimationFrame(animBurbujas);}
animBurbujas();
window.addEventListener("resize",()=>{canvasB.width = window.innerWidth;canvasB.height = window.innerHeight;});
const canvasStars = document.getElementById("stars-bg");
canvasStars.width = window.innerWidth;canvasStars.height = window.innerHeight;
const ctxStars = canvasStars.getContext("2d");
let stars=[];
function initStars(){stars=[];for(let i=0;i<17;i++){stars.push({
  x:Math.random()*canvasStars.width,
  y:Math.random()*canvasStars.height,
  r:Math.random()*1.15+0.97,
  a:Math.random()*0.71+0.13,
  speed:Math.random()*0.33+0.06
});}}
initStars();
function drawStars(){ctxStars.clearRect(0,0,canvasStars.width,canvasStars.height);
  stars.forEach(st=>{
    ctxStars.save();ctxStars.globalAlpha = st.a; ctxStars.beginPath();ctxStars.arc(st.x,st.y,st.r,0,2*Math.PI);ctxStars.fillStyle='#fff'; ctxStars.shadowColor='#fd71d1';ctxStars.shadowBlur=9;ctxStars.fill();ctxStars.restore();
    st.y += st.speed; if(st.y>canvasStars.height+4){st.x=Math.random()*canvasStars.width;st.y=-6;}
  });requestAnimationFrame(drawStars);}
drawStars();
window.addEventListener("resize",()=>{canvasStars.width = window.innerWidth;canvasStars.height = window.innerHeight;initStars();});
const canvasConf = document.getElementById("confettiBg");
canvasConf.width = window.innerWidth;canvasConf.height = window.innerHeight;
const ctxConf = canvasConf.getContext("2d");
let confettiArr = [];
function dropConfetti(x,y){
  for(let i=0;i<11;i++){
    confettiArr.push({x:x,y:y,vx:Math.random()*2-1,vy:-Math.random()*3.6-1.1,
      size:Math.random()*8+3,color:["#fd71d1","#fadcaf","#ffd6f2","#fcafb8","#fec089"][Math.floor(Math.random()*5)],alpha:.99
    });
  }
}
document.body.addEventListener('pointerdown',e=>{dropConfetti(e.clientX,e.clientY);});
function animarConfetti(){ctxConf.clearRect(0,0,canvasConf.width,canvasConf.height);
  confettiArr.forEach((c,i)=>{
    ctxConf.globalAlpha = c.alpha;ctxConf.beginPath();ctxConf.arc(c.x,c.y,c.size,0,2*Math.PI);ctxConf.fillStyle=c.color;ctxConf.fill();
    c.x += c.vx;c.y += c.vy;c.vy+=0.11;c.alpha-=0.012;
  });confettiArr = confettiArr.filter(c=>c.alpha>0);requestAnimationFrame(animarConfetti);}
animarConfetti();
window.addEventListener("resize",()=>{canvasConf.width = window.innerWidth;canvasConf.height = window.innerHeight;});
document.getElementById("btnExplosion").addEventListener('click',()=>{
  lanzaFuegosArtificiales();lanzaArcoiris();if(window.navigator.vibrate) window.navigator.vibrate([110,77,103,53]);
});
function lanzaFuegosArtificiales(){
  const canvasFA=document.createElement('canvas');canvasFA.width=window.innerWidth;canvasFA.height=window.innerHeight;
  canvasFA.style.position="fixed";canvasFA.style.top="0";canvasFA.style.left="0";canvasFA.style.zIndex=101;canvasFA.style.pointerEvents="none";
  document.body.appendChild(canvasFA);const ctxfa=canvasFA.getContext('2d');let fireworks=[];
  for(let i=0;i<3;i++) fireworks.push(nuevoFuego());
  function animar(){ctxfa.clearRect(0,0,canvasFA.width,canvasFA.height);
    fireworks.forEach((fwk,idx)=>{fwk.particulas.forEach(part=>{
      ctxfa.save();ctxfa.globalAlpha=part.a;ctxfa.beginPath();ctxfa.arc(part.x,part.y,part.size,0,2*Math.PI);
      ctxfa.fillStyle=part.color;ctxfa.shadowColor=part.color;ctxfa.shadowBlur=10;ctxfa.fill();ctxfa.restore();
      part.x+=part.vx;part.y+=part.vy;part.a-=.009;});
    fwk.t++;});requestAnimationFrame(animar);}
  animar();setTimeout(()=>canvasFA.remove(),1200);}
function nuevoFuego(){
  const cx=Math.random()*window.innerWidth*.98;const cy=Math.random()*window.innerHeight*.38+57;let particulas=[];
  const colores=["#fd71d1","#fadcaf","#ffd6f2","#fcafb8","#fec089"];
  for(let i=0;i<8;i++){const ang=(2*Math.PI/8)*i; particulas.push({x:cx,y:cy,vx:Math.cos(ang)*(Math.random()*1.07+0.31),vy:Math.sin(ang)*(Math.random()*1.15+0.53),size:Math.random()*4.6+2.4,color:colores[Math.floor(Math.random()*colores.length)],a:1});}
  return {particulas,t:0};}
function lanzaArcoiris(){
  const arco=document.getElementById("arcoiris");
  arco.innerHTML='<svg width="100vw" height="100vh" viewBox="0 0 900 180" style="position:absolute;bottom:0;left:0;width:100vw;height:11vh;z-index:3050;">'
  +'<path d="M70,144 Q450,-83 830,144" stroke="#fd71d1" stroke-width="9" fill="none"/>'
  +'<path d="M90,154 Q450,-73 810,154" stroke="#fadcaf" stroke-width="6" fill="none"/>'
  +'<path d="M110,166 Q450,-58 790,166" stroke="#fcafb8" stroke-width="4" fill="none"/>'
  +'</svg>'; setTimeout(()=>arco.innerHTML='',1200);
}