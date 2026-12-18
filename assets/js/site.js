(() => {
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('span').textContent=open?'−':'＋';});}
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const items=document.querySelectorAll('.reveal');
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduceMotion&&'IntersectionObserver'in window&&items.length){document.documentElement.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const delay=Math.min([...items].indexOf(entry.target)%4,3)*95;entry.target.style.transitionDelay=delay+'ms';entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.14,rootMargin:'0px 0px -35px 0px'});items.forEach(el=>observer.observe(el));}else{items.forEach(el=>el.classList.add('is-visible'));}
 const art=document.querySelector('.hero-art');
 if(art&&!reduceMotion&&window.matchMedia('(pointer:fine)').matches){let frame=0;art.addEventListener('pointermove',e=>{if(frame)return;frame=requestAnimationFrame(()=>{const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;art.style.setProperty('--pointer-x',(x*10).toFixed(2)+'px');art.style.setProperty('--pointer-y',(y*10).toFixed(2)+'px');frame=0;});});art.addEventListener('pointerleave',()=>{art.style.setProperty('--pointer-x','0px');art.style.setProperty('--pointer-y','0px');});}
 const giftButton=document.getElementById('gift-submit');
 if(giftButton){giftButton.addEventListener('click',()=>{
  const interest=document.getElementById('gift-interest').value;
  const person=document.getElementById('gift-person').value;
  const result=document.getElementById('gift-result');
  if(person==='child'){
   result.innerHTML=`<span class="result-spark">✳</span><p class="eyebrow">AN HONEST AGE CHECK</p><h2>We would not recommend this one <em>for a child.</em></h2><p>Our only current title, The Backyard Birdwatcher’s Activity Book, is positioned for adult beginners—not as a children’s or teen book. We would rather not suggest an unsuitable gift.</p><a class="button" href="/books/">See the current AVADHANAM catalogue →</a>`;
  }else if(interest==='nature'){
   result.innerHTML=`<span class="result-spark">✳</span><p class="eyebrow">A GENUINE MATCH FROM OUR CATALOGUE</p><h2>A thoughtful nature gift <em>for an adult.</em></h2><p>The Backyard Birdwatcher’s Activity Book by AVADHANAM may suit an adult who is curious about birds and beginning to explore birdwatching. It is not a specialist field guide and may not suit an experienced birder seeking detailed species reference.</p><a class="button" href="/books/backyard-birdwatcher/">See the book and buying options →</a>`;
  }else{
   result.innerHTML=`<span class="result-spark">✳</span><p class="eyebrow">NO FORCED MATCHES</p><h2>We don’t have <em>the right title yet.</em></h2><p>Our current catalogue has one book for adult beginner birdwatchers. It does not clearly match this interest, so we will not recommend it just to fill the space.</p><a class="button" href="/books/">See our current catalogue →</a>`;
  }
  result.classList.remove('result-arrive');requestAnimationFrame(()=>result.classList.add('result-arrive'));
 });}
 const questionSearch=document.getElementById('question-search');
 if(questionSearch){const questions=[...document.querySelectorAll('.faq-block details')];const count=document.getElementById('question-count');questionSearch.addEventListener('input',()=>{const term=questionSearch.value.trim().toLowerCase();let visible=0;questions.forEach(item=>{const match=!term||item.textContent.toLowerCase().includes(term);item.hidden=!match;if(match)visible++;});count.textContent=term?visible+' matching question'+(visible===1?'':'s')+'.':'Browse all questions below.';});}
})();