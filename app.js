const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<div class="grid" id="g"></div><button id="clear">Clear</button>';
const g=document.getElementById('g');
for(let i=0;i<80;i++){const c=document.createElement('button');c.className='cell';c.dataset.i=i;g.appendChild(c)}
function stats(){const on=document.querySelectorAll('.cell.on').length;out.textContent=`Painted cells: ${on}/80`;}
ui.onclick=e=>{const c=e.target.closest('.cell');if(c)c.classList.toggle('on');if(e.target.id==='clear')document.querySelectorAll('.cell').forEach(x=>x.classList.remove('on'));stats();};stats();
