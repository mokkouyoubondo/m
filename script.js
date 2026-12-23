const clock = document.getElementById('clock');
function tick(){clock.textContent=new Date().toLocaleTimeString('en-GB',{hour12:false});}
tick();setInterval(tick,1000);

const field=document.getElementById('gridField');
for(let i=0;i<63;i++){
  const cell=document.createElement('span');cell.className='grid-cell';
  cell.style.setProperty('--d',`${1.1+Math.random()*2.8}s`);
  cell.style.setProperty('--delay',`${Math.random()*-3}s`);
  cell.style.setProperty('--s',`${.35+Math.random()*.65}`);
  cell.style.setProperty('--c',Math.random()>.82?'#d6ff38':'#342d50');
  field.appendChild(cell);
}

const area=document.getElementById('playArea'),coords=document.getElementById('coords');
function move(e){
  const r=area.getBoundingClientRect();
  const x=e.clientX-r.left,y=e.clientY-r.top;
  const nx=x/r.width-.5,ny=y/r.height-.5;
  area.classList.add('active');
  area.querySelector('.play-dot').style.transform=`translate(${nx*150}px,${ny*150}px) scale(1.8)`;
  area.querySelector('.ring-a').style.transform=`translate(${nx*35}px,${ny*35}px) scale(1.15)`;
  area.querySelector('.ring-b').style.transform=`translate(${-nx*25}px,${-ny*25}px) rotate(${nx*40}deg)`;
  coords.textContent=`X ${String(Math.round(x)).padStart(3,'0')} / Y ${String(Math.round(y)).padStart(3,'0')}`;
}
area.addEventListener('pointermove',move);
area.addEventListener('pointerleave',()=>{area.classList.remove('active');area.querySelector('.play-dot').style.transform='';coords.textContent='X 000 / Y 000';});

document.getElementById('again').addEventListener('click',()=>{
  document.querySelectorAll('.stage').forEach(el=>{el.animate([{filter:'hue-rotate(0deg)'},{filter:'hue-rotate(180deg)'},{filter:'hue-rotate(360deg)'}],{duration:1100,easing:'ease-in-out'});});
  window.scrollTo({top:0,behavior:'smooth'});
});

const soundToggle=document.getElementById('soundToggle');
soundToggle.addEventListener('click',()=>{
  const on=soundToggle.classList.toggle('on');
  document.getElementById('soundLabel').textContent=on?'SOUND STILL OFF':'SOUND OFF';
});
