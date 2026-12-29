const rail=document.querySelector('.rail'), modal=document.querySelector('dialog');
document.querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>{
const end=rail.scrollWidth-rail.clientWidth,step=Number(btn.dataset.step);
const dx=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
const target=rail.scrollLeft+step*dx*2;
rail.scrollTo({left:step<0 && rail.scrollLeft<2?end:step>0 && rail.scrollLeft>=end-2?0:Math.min(end,Math.max(0,target)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});
for(const btn of rail.children) btn.onclick=()=>{
modal.querySelector('img').src=btn.querySelector('img').src;
modal.querySelector('h3').textContent=btn.textContent;
modal.querySelector('strong').textContent=btn.dataset.count+' steps to hatch';
modal.querySelector('p').textContent=btn.dataset.info;
modal.showModal();
};
modal.querySelector('button').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal && !modal.matches(':hover'))modal.close()};