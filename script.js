const $=s=>document.querySelector(s),pages=$('#pages');
const sections=[...document.querySelectorAll('section')];
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
// missing photos fall back to the placeholder
document.querySelectorAll('img').forEach(i=>{const drop=()=>i.remove();i.onerror=drop;if(i.complete&&!i.naturalWidth)drop()});
$('#intro').onclick=()=>{$('#intro').classList.add('gone');pages.inert=false;sections[0].classList.add('seen')};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');$('#count').textContent=(sections.indexOf(e.target)+1)+' of 5'}}),{root:pages,threshold:.5});
setTimeout(()=>sections.slice(1).forEach(s=>io.observe(s)));io.observe(sections[0]);
$('.env').onclick=e=>{e.currentTarget.classList.add('open');setTimeout(()=>sections[1].scrollIntoView({behavior:'smooth'}),1300)};
