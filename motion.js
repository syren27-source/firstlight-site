(function(){
  var d=document.documentElement; d.classList.add('mo');
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // reveal on scroll
  var sel='.hero > *, .wrap > section > *, .card, .decisions li, .gallery figure, .ctaband, .points li, .row.work, .work-row, .pagehead > *, h1, .lede';
  var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !e.closest('header,footer,nav')});
  els.forEach(function(e,i){e.classList.add('rv');});
  if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
  else{
    var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var t=x.target;var k=[].indexOf.call(t.parentNode.children,t);t.style.transitionDelay=Math.min(k,5)*90+'ms';t.classList.add('in');o.unobserve(t)}})},{threshold:.1,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){o.observe(e)});
  }
  // page transition
  if(!rm){
    document.addEventListener('click',function(e){
      var a=e.target.closest('a[href]');
      if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||a.origin!==location.origin||a.pathname===location.pathname||/^#/.test(a.getAttribute('href')))return;
      if(/\.(pdf|zip|png|jpg)$/i.test(a.pathname))return;
      e.preventDefault();d.classList.add('leaving');setTimeout(function(){location.href=a.href},300);
    });
    window.addEventListener('pageshow',function(){d.classList.remove('leaving')});
  }
})();
