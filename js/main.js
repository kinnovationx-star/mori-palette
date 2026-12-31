(function(){
  var root=document.documentElement;
  root.classList.add('js');
  var btn=document.getElementById('menuBtn');
  btn.addEventListener('click',function(){
    var open=document.body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded',open?'true':'false');
    btn.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
  });
  document.querySelectorAll('.gnav a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open');btn.setAttribute('aria-expanded','false');});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.body.classList.remove('menu-open');btn.setAttribute('aria-expanded','false');}});
  var els=document.querySelectorAll('.fx,.fx-pop');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.01});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(function(el){el.classList.add('in');});}
  window.addEventListener('load',function(){
    els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('in');});
  });
  var track=document.getElementById('mvTrack');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(track&&!reduce){
    var x=0,last=null,speed=36;
    function gap(){return parseFloat(getComputedStyle(track).columnGap)||24;}
    function step(t){
      if(last!==null){
        var dt=Math.min(.05,(t-last)/1000);
        x-=speed*dt;
        var first=track.firstElementChild,w=first.getBoundingClientRect().width+gap();
        if(-x>=w){track.appendChild(first);x+=w;}
        track.style.transform='translate3d('+x.toFixed(2)+'px,0,0)';
      }
      last=t;requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
})();
(function(){
  var L=[].slice.call(document.querySelectorAll('#news-list li')),B=[].slice.call(document.querySelectorAll('[data-tab]')),M=document.getElementById('news-more'),MT=M?M.querySelector('.nw-more-t')||M:null;
  var A={info:'cat-info',ikusei:'cat-ikusei',event:'cat-event',media:'cat-media',feature:'cat-feature',blog:'cat-blog'},N={info:'お知らせ',ikusei:'講座',event:'イベント',media:'掲載',feature:'特集',blog:'日記'};
  function show(k){var n=0;L.forEach(function(li){var ok=(k==='all'||li.getAttribute('data-cat')===k)&&n<(k==='all'?5:3);li.hidden=!ok;li.classList.toggle('is-first',ok&&n===0);if(ok)n++;});
    B.forEach(function(b){var on=b.getAttribute('data-tab')===k;b.classList.toggle('is-on',on);b.setAttribute('aria-selected',on?'true':'false');});
    if(M){M.href=k==='all'?'news.html':'news.html#'+A[k];MT.textContent=k==='all'?'お知らせ一覧へ':N[k]+'の一覧へ';}}
  B.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-tab'));});});
  if(L.length)show('all');
})();
