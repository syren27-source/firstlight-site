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
