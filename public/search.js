
const field=document.querySelector('#search'),groups=document.querySelectorAll('.group'),allTiles=document.querySelectorAll('.tile');
const norm=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function filterTools(){
const terms=norm(field.value).split(' ');let n=0;
for(const el of allTiles){let hay=norm(el.querySelector('h3').textContent+' '+el.querySelector('p').textContent+' '+el.dataset.find);el.hidden=!terms.every(q=>hay.includes(q)||hay.split(' ').some((w,i,arr)=>w+(arr[i+1]||'')===q));if(!el.hidden)n++}
for(const g of groups){let k=g.querySelectorAll('.tile:not([hidden])').length;g.hidden=!k;let span=g.querySelector('h2 span');if(span)span.textContent=k}
document.querySelector('#count').textContent=n+(n===1?' tool':' tools');document.querySelector('.empty').hidden=n>0
}
field.oninput=filterTools;field.form.onsubmit=ev=>{ev.preventDefault();filterTools();document.querySelector('#everything').scrollIntoView()};
function focusField(){if(location.hash==='#search')field.focus()}
window.addEventListener('hashchange',focusField);focusField();filterTools();
const active=document.querySelector('.active');if(active)active.parentElement.scrollLeft=active.offsetLeft-active.parentElement.offsetLeft;
