(function(){
  var plates=[].slice.call(document.querySelectorAll('.plate'));
  if(!plates.length)return;
  var cap=document.getElementById('stage-cap'),ticks=[].slice.call(document.querySelectorAll('.ticks i'));
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,i=0,t;
  function show(n){
    plates.forEach(function(p,k){p.classList.toggle('on',k===n)});
    ticks.forEach(function(x,k){x.classList.remove('on');if(k===n){void x.offsetWidth;x.classList.add('on')}});
    if(cap)cap.textContent=plates[n].getAttribute('data-cap');
  }
  function next(){i=(i+1)%plates.length;show(i)}
  show(0);
  if(!rm){t=setInterval(next,7000);document.addEventListener('visibilitychange',function(){if(document.hidden){clearInterval(t)}else{clearInterval(t);t=setInterval(next,7000)}})}
  ticks.forEach(function(x,k){x.style.cursor='pointer';x.addEventListener('click',function(){i=k;show(k);if(!rm){clearInterval(t);t=setInterval(next,7000)}})});
})();
/* v5 motion hooks */
(function(){
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var h1=document.querySelector('.stage h1');
  if(h1&&!rm&&document.documentElement.dir!=='rtl'&&!h1.querySelector('.w')&&h1.children.length===0){
    var words=h1.textContent.trim().split(/\s+/);
    h1.innerHTML=words.map(function(w,i){return '<span class="w"><span style="--i:'+i+'">'+w+'</span></span>'}).join(' ');
  }
  var tilt=document.querySelector('.tilt');
  if(tilt&&!rm){
    var raf;function upd(){raf=0;var sc=Math.min(window.scrollY/Math.max(innerHeight,1),1.2);
      if(innerWidth>900){tilt.style.setProperty('--ry',(-9+sc*16).toFixed(2)+'deg');tilt.style.setProperty('--rx',(sc*-5).toFixed(2)+'deg')}}
    addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(upd)},{passive:true});upd();
  }
  if(rm||!('IntersectionObserver' in window))return;
  var items=[].slice.call(document.querySelectorAll('.reel-row li,.gallery figure,.concept-link .shot'));
  if(!items.length)return;
  document.documentElement.classList.add('sr-on');
  items.forEach(function(e){e.classList.add('sr');if(e.classList.contains('shot'))e.classList.add('shotbox')});
  var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var t=x.target,k=[].indexOf.call(t.parentNode.children,t);setTimeout(function(){t.classList.add('sr-in')},Math.min(k,4)*140);o.unobserve(t)}})},{threshold:.12});
  items.forEach(function(e){o.observe(e)});
})();
(function(){
  var scr=document.querySelector('.screen');if(!scr)return;
  var ifr=[].slice.call(scr.querySelectorAll('iframe.live'));
  function fit(){var s=scr.clientWidth/1280;ifr.forEach(function(f){f.style.setProperty('--fs',s.toFixed(4))});}
  fit();addEventListener('resize',fit);if('ResizeObserver' in window)new ResizeObserver(fit).observe(scr);
  var pill=document.getElementById('url-pill');
  if(pill){new MutationObserver(function(){var on=scr.querySelector('.plate.on');if(on)pill.textContent=on.getAttribute('data-url')}).observe(scr,{subtree:true,attributes:true,attributeFilter:['class']});}
})();
if(window.self!==window.top){document.documentElement.classList.add('embed');}
