(() => {
 const root=document.documentElement, menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks'), theme=document.querySelector('.theme');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
 let saved=null;try{saved=localStorage.getItem('madhumitha-theme')}catch(e){}if(saved==='dark')root.classList.add('dark');
 const label=()=>theme?.setAttribute('aria-label',root.classList.contains('dark')?'Switch to light mode':'Switch to dark mode');label();
 theme?.addEventListener('click',()=>{root.classList.toggle('dark');try{localStorage.setItem('madhumitha-theme',root.classList.contains('dark')?'dark':'light')}catch(e){}label()});
 // Add helpful labels to the decorative chart bars for pointer and assistive-technology users.
 document.querySelectorAll('.bars i').forEach((bar,i)=>{bar.title=`Analytics bar ${i+1}`;bar.setAttribute('aria-label',`Illustrative chart bar ${i+1}`)});
 // Expand/collapse skill groups so visitors can explore the toolkit interactively.
 document.querySelectorAll('.skill-toggle').forEach(btn=>btn.addEventListener('click',()=>{const card=btn.closest('.skill');const expanded=card.classList.toggle('expanded');btn.setAttribute('aria-expanded',String(expanded));const symbol=btn.querySelector('b');if(symbol)symbol.textContent=expanded?'−':'+'}));
 const buttons=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.project')],count=document.querySelector('.count'),empty=document.querySelector('.empty');
 buttons.forEach(btn=>btn.addEventListener('click',()=>{const f=btn.dataset.filter;buttons.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});let n=0;cards.forEach(card=>{const show=f==='all'||card.dataset.tech.split(' ').includes(f);card.hidden=!show;if(show)n++});if(count)count.textContent=`Showing ${n} project${n===1?'':'s'}`;if(empty)empty.hidden=n!==0}));
 // Give non-link information cards a consistent, keyboard-visible interactive focus state.
 document.querySelectorAll('.education,.experience,.achievement,.about-quote,.facts>div').forEach((card)=>{card.setAttribute('tabindex','0')});
 const top=document.querySelector('.top');const scroll=()=>top?.classList.toggle('show',scrollY>420);addEventListener('scroll',scroll,{passive:true});scroll();
 const sections=[...document.querySelectorAll('main section[id]')];if('IntersectionObserver'in window){const activeObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){nav?.querySelectorAll('a').forEach(a=>a.classList.remove('active'));nav?.querySelector(`a[href="#${e.target.id}"]`)?.classList.add('active')}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>activeObs.observe(s));
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.heading,.skill,.project,.education,.experience,.cert,.achievement').forEach(el=>reveal.observe(el))
 }else document.querySelectorAll('.heading,.skill,.project,.education,.experience,.cert,.achievement').forEach(el=>el.classList.add('in'));
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
})();