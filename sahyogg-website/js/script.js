(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
// mobile menu
var b=$('.burger')[0],m=document.getElementById('menu');
b.onclick=function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)};
// placeholder photos
var ph='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#fff1d2"/><circle cx="200" cy="120" r="40" fill="#F2C14E"/><text x="200" y="210" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#3b2a24">Photo placeholder</text><text x="200" y="238" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#3b2a24">Add file to assets/images/</text></svg>');
$('img[data-photo]').forEach(function(i){function f(){i.src=ph;i.classList.add('is-ph')}i.addEventListener('error',f,{once:true});if(i.complete&&!i.naturalWidth)f()});
// scroll reveal
var rv=$('.rv');if(rm||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('on')})}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.15});rv.forEach(function(e){io.observe(e)})}
// creeper + warli story
var vine=document.getElementById('vine'),cfs=$('.cf'),story=$('.story')[0],sts=$('.st'),tick=false;
function upd(){tick=false;var h=document.documentElement.scrollHeight-innerHeight,p=h>0?Math.min(1,scrollY/h):0;
vine.style.strokeDashoffset=rm?0:1-p;cfs.forEach(function(e){e.classList.toggle('on',rm||p>=e.getAttribute('data-at')*.95)});
if(story){var r=story.getBoundingClientRect(),q=Math.max(0,Math.min(1,(innerHeight*.9-r.top)/(r.height+innerHeight*.2)));sts.forEach(function(e){e.classList.toggle('on',rm||q>=e.getAttribute('data-at'))})}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
// lightbox
var gi=$('.gi');if(gi.length){var lb=document.createElement('div'),cur=0,tx=0;lb.className='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Photo viewer');
lb.innerHTML='<style>.lb{position:fixed;inset:0;background:rgba(40,25,20,.92);z-index:50;display:flex;align-items:center;justify-content:center}.lb[hidden]{display:none}.lb img{max-width:88vw;max-height:84vh;border-radius:10px}.lb button{position:absolute;background:#fff;border:0;border-radius:50%;width:48px;height:48px;font-size:26px;cursor:pointer}.lb .x{top:14px;right:14px}.lb .p{left:10px}.lb .n{right:10px}</style><button class="x" aria-label="Close">&times;</button><button class="p" aria-label="Previous photo">&#8249;</button><img alt=""><button class="n" aria-label="Next photo">&#8250;</button>';
document.body.appendChild(lb);var li=$('img',lb)[0],last;
function show(i){cur=(i+gi.length)%gi.length;var s=$('img',gi[cur])[0];li.src=s.src;li.alt=s.alt}
function open(i){last=document.activeElement;lb.hidden=false;show(i);$('.x',lb)[0].focus()}
function close(){lb.hidden=true;last&&last.focus()}
gi.forEach(function(g,i){g.onclick=function(){open(i)}});
$('.x',lb)[0].onclick=close;$('.p',lb)[0].onclick=function(){show(cur-1)};$('.n',lb)[0].onclick=function(){show(cur+1)};
lb.onclick=function(e){if(e.target===lb)close()};
addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))})}
// forms: honest behaviour. No endpoint = open email app; endpoint = real POST, success only if server says OK.
$('.js-form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var msg=$('.msg',f)[0];
if(!f.checkValidity()){msg.textContent='Please fill in the required fields correctly.';f.reportValidity();return}
var ep=f.getAttribute('data-endpoint'),d=new FormData(f);
if(!ep){var body=[];$('input,textarea',f).forEach(function(i){var l=$('label[for="'+i.id+'"]',f)[0];if(i.value)body.push((l?l.textContent.replace(' (optional)',''):i.name)+': '+i.value)});msg.textContent='Opening your email app with your message ready. Please press Send there. Nothing has been sent yet.';location.href='mailto:sahyoggalld@gmail.com?subject='+encodeURIComponent(f.id==='vform'?'Volunteer application':'Message from website')+'&body='+encodeURIComponent(body.join('\n'));return}
msg.textContent='Sending...';fetch(ep,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(r){if(r.ok){msg.textContent='Thank you! Your message was sent.';f.reset()}else{msg.textContent='Sorry, it could not be sent. Please email or call us.'}}).catch(function(){msg.textContent='Network problem. Please email or call us.'})})});
// touch: bloom a flower on tap
$('.card,.btn').forEach(function(e){e.addEventListener('touchstart',function(){e.classList.add('bloomed');setTimeout(function(){e.classList.remove('bloomed')},1400)},{passive:true})});
})();
