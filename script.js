const entry=document.getElementById('entry'), main=document.getElementById('main'), openBtn=document.getElementById('openBtn'), musicBtn=document.getElementById('musicBtn');
    let audioCtx, musicOn=false, melodyTimer, noteIndex=0;
    // A gentle, synthesized Christmas melody starts only after the visitor opens the card.
    const melody=[392,523,523,587,523,494,440,0,440,587,587,659,587,523,494,0,392,392,659,659,698,659,587,523,440,392,392,440,587,494,523,0];
    function playNote(freq){if(!freq||!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.045,audioCtx.currentTime+.035);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.42);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.44)}
    function toggleMusic(force){musicOn=force??!musicOn;if(musicOn){audioCtx??=new(window.AudioContext||window.webkitAudioContext)();audioCtx.resume();clearInterval(melodyTimer);melodyTimer=setInterval(()=>{playNote(melody[noteIndex++%melody.length])},340);musicBtn.innerHTML='<span>♫</span> Nhạc nền: bật'}else{clearInterval(melodyTimer);musicBtn.innerHTML='<span>♫</span> Nhạc nền: tắt'}}
    openBtn.addEventListener('click',()=>{entry.classList.add('hidden');main.classList.add('visible');setTimeout(()=>entry.remove(),700);toggleMusic(true);burst(window.innerWidth*.5,window.innerHeight*.55,15)});
    musicBtn.addEventListener('click',()=>toggleMusic());
    const photo=document.getElementById('couplePhoto'),photos=['assets/couple-kiss.jpg','assets/couple-hug.jpg','assets/couple-smile.jpg','assets/couple-session-1.jpg','assets/couple-session-2.jpg'];let photoIndex=0;
    setInterval(()=>{if(!main.classList.contains('visible'))return;photo.style.opacity='0';setTimeout(()=>{photoIndex=(photoIndex+1)%photos.length;photo.src=photos[photoIndex];photo.style.opacity='1'},450)},5600);photo.style.transition='opacity .45s';
    const sleigh=document.getElementById('sleigh');
    function sleighClick(){
      dropGifts(18);
      sleigh.classList.toggle('message-visible');
    }
    sleigh.addEventListener('click',sleighClick);
    sleigh.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sleighClick()}});
    function dropGifts(count){
      const layer=document.getElementById('floaties');
      const remaining=Math.max(0,28-layer.childElementCount);
      const fragment=document.createDocumentFragment();
      for(let i=0;i<Math.min(count,remaining);i++){
        const el=document.createElement('span');
        el.className='floaty';
        el.textContent=['🎁','🎁','💝','💖','❤️','💛'][Math.floor(Math.random()*6)];
        el.style.left=(Math.random()*94+3)+'vw';
        el.style.top=(-40-Math.random()*innerHeight*.55)+'px';
        el.style.setProperty('--drift',(Math.random()*150-75)+'px');
        el.style.setProperty('--size',(22+Math.random()*26)+'px');
        el.style.animationDuration=(3.2+Math.random()*1.7)+'s';
        el.style.animationDelay=(Math.random()*1.2)+'s';
        fragment.appendChild(el);
        setTimeout(()=>el.remove(),6100);
      }
      layer.appendChild(fragment);
    }
    function burst(x,y,count){
      const layer=document.getElementById('floaties');
      const remaining=Math.max(0,28-layer.childElementCount);
      const fragment=document.createDocumentFragment();
      for(let i=0;i<Math.min(count,remaining);i++){
        const el=document.createElement('span');el.className='floaty';
        el.textContent=['❤️','🎁','✨','💝','❄️'][Math.floor(Math.random()*5)];
        el.style.left=(x+(Math.random()-.5)*100)+'px';el.style.top=(y+(Math.random()-.5)*35)+'px';
        el.style.setProperty('--drift',(Math.random()*180-90)+'px');el.style.setProperty('--size',(18+Math.random()*21)+'px');
        el.style.animationDelay=(Math.random()*.28)+'s';fragment.appendChild(el);setTimeout(()=>el.remove(),3200);
      }
      layer.appendChild(fragment);
    }
    // Lightweight canvas snow, resized for desktop and mobile.
    const canvas=document.getElementById('snow'),ctx=canvas.getContext('2d');let flakes=[],w=0,h=0,dpr=1;
    function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);flakes=Array.from({length:Math.min(85,Math.round(w/10))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.3+.6,v:Math.random()*1.05+.35,s:Math.random()*.7+.2,a:Math.random()*.55+.2}))}
    function snow(){ctx.clearRect(0,0,w,h);for(const f of flakes){ctx.beginPath();ctx.fillStyle=`rgba(255,250,238,${f.a})`;ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y+=f.v;f.x+=Math.sin(f.y*.012)*f.s;if(f.y>h+5){f.y=-5;f.x=Math.random()*w}if(f.x>w+5)f.x=-5}requestAnimationFrame(snow)}addEventListener('resize',resize);resize();snow();
