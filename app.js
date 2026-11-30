(function(){
  var top=document.getElementById('top'),b=document.getElementById('burger'),nav=document.getElementById('nav');
  function przew(){top.classList.toggle('przew',window.scrollY>40)}
  przew();window.addEventListener('scroll',przew,{passive:true});
  b.addEventListener('click',function(){var o=top.classList.toggle('menu-otwarte');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu');document.body.style.overflow=o?'hidden':''});
  nav.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('menu-otwarte');b.setAttribute('aria-expanded','false');document.body.style.overflow=''})});
  var tor=document.getElementById('tor');
  document.querySelectorAll('.strzalki button').forEach(function(btn){btn.addEventListener('click',function(){var e=tor.querySelector('.etap');var w=e?e.getBoundingClientRect().width+28:400;tor.scrollBy({left:w*(+btn.dataset.kier),behavior:'smooth'})})});
  var x0=0,s0=0,ciag=false,ruch=0;
  tor.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;ciag=true;ruch=0;x0=e.clientX;s0=tor.scrollLeft});
  window.addEventListener('pointermove',function(e){if(!ciag)return;var d=e.clientX-x0;ruch=Math.abs(d);if(ruch>4)tor.classList.add('ciagnie');tor.scrollLeft=s0-d});
  window.addEventListener('pointerup',function(){if(!ciag)return;ciag=false;if(tor.classList.contains('ciagnie')){var e=tor.querySelector('.etap'),w=e.getBoundingClientRect().width+28;var cel=Math.round(tor.scrollLeft/w)*w;tor.classList.remove('ciagnie');tor.scrollTo({left:cel,behavior:'smooth'})}});
  var r=document.getElementById('rok');if(r)r.textContent=new Date().getFullYear();
})();
