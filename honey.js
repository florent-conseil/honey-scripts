(function(){
  var bgs=['linear-gradient(145deg,#3B1F0A 0%,#7A4010 55%,#C9973A 100%)','linear-gradient(145deg,#0A2E1A 0%,#1A5C34 55%,#4A9E6A 100%)','linear-gradient(145deg,#2A0E0E 0%,#6B2222 55%,#B05030 100%)','linear-gradient(145deg,#0E1A2E 0%,#1E3A6B 55%,#3A6BB0 100%)','linear-gradient(145deg,#1E0A2E 0%,#4A1A6B 55%,#8A4AB0 100%)','linear-gradient(145deg,#1A1A1A 0%,#3A3A3A 55%,#6A6A6A 100%)'];
  var cur=0,n=0,tk=null;

  function go(idx){
    if(!tk)return;
    cur=Math.max(0,Math.min(idx,n-1));
    tk.style.transform='translateX(-'+(cur*100)+'%)';
    var pv=document.getElementById('htc-prev');
    var nx=document.getElementById('htc-next');
    if(pv)pv.style.opacity=cur===0?'0.3':'1';
    if(nx)nx.style.opacity=cur===n-1?'0.3':'1';
  }

  function attachClicks(){
    var pv=document.getElementById('htc-prev');
    var nx=document.getElementById('htc-next');
    tk=document.querySelector('.htc-track');
    if(!pv||!nx||!tk)return;
    n=tk.children.length;
    pv.onclick=function(){if(cur>0)go(cur-1);};
    nx.onclick=function(){if(cur<n-1)go(cur+1);};
  }

  function initBurger(){
    var burger=document.querySelector('.burger-btn');
    var mobileMenu=document.querySelector('.mobile-menu');
    var closeBtn=document.querySelector('.close-btn');
    if(!burger||!mobileMenu)return;
    burger.onclick=function(){
      mobileMenu.style.display='flex';
      document.body.style.overflow='hidden';
    };
    if(closeBtn){
      closeBtn.onclick=function(){
        mobileMenu.style.display='none';
        document.body.style.overflow='';
      };
    }
    var mobileLinks=mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(function(link){
      link.onclick=function(){
        mobileMenu.style.display='none';
        document.body.style.overflow='';
      };
    });
  }

  function pageInit(){
    if(window._hfPageReady)return;
    window._hfPageReady=true;
    document.body.classList.add('hf-ready');
    var ob=new IntersectionObserver(function(e){
      e.forEach(function(x){
        if(x.isIntersecting){
          var d=parseInt(x.target.getAttribute('data-hfd'))||0;
          setTimeout(function(){x.target.classList.add('hf-in');},d);
          ob.unobserve(x.target);
        }
      });
    },{threshold:.12});
    ['.hf-intro-text','.hf-intro-sticky','.hf-values-hd','.hf-vc','.hf-join-ttl','.hf-join-sub','.hf-join-body','.hf-join-cta'].forEach(function(s){
      document.querySelectorAll(s).forEach(function(el,i){
        if(s==='.hf-vc')el.setAttribute('data-hfd',i*90);
        ob.observe(el);
      });
    });
    document.querySelectorAll('.hf-vc').forEach(function(c){
      c.addEventListener('mouseenter',function(){c.style.transition='background .4s,box-shadow .4s';});
      c.addEventListener('mousemove',function(e){
        var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        c.style.transform='translateY(-6px) rotateY('+(x*14)+'deg) rotateX('+(-y*10)+'deg)';
      });
      c.addEventListener('mouseleave',function(){
        c.style.transition='background .4s,box-shadow .4s,transform .4s cubic-bezier(.16,1,.3,1)';
        c.style.transform='';
      });
    });
  }

  window.addEventListener('load',function(){
    pageInit();
    initBurger();
    setTimeout(function(){
      attachClicks();
      setInterval(attachClicks,1000);
    },2000);
  });
})();
