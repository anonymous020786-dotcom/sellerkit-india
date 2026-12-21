const byId=id=>document.getElementById(id);
if(byId('blogQuery')){
 const filter=()=>{let count=0;for(const card of document.querySelectorAll('.postCard')){
 const topic=byId('topicFilter').value;
 card.hidden=!!(topic&&card.dataset.topic!==topic)||!byId('blogQuery').value.trim().toLowerCase().split(/\s+/).every(w=>[...card.querySelectorAll('b,h3,p,span,small')].map(e=>e.textContent).join(' ').toLowerCase().split(/[^a-z0-9]+/).some(token=>token.startsWith(w)));
 if(!card.hidden)count++}
 byId('articlesFound').textContent=count?count+(count===1?' article':' articles'):'No matches. Try another topic.'};
 byId('topicFilter').onchange=byId('blogQuery').oninput=filter;filter()
}else{
const form=document.querySelector('.compose'),statusLine=byId('draftStatus'),to='admin@tools.zestcommerce.in';
function draft(){
 const name=byId('subject').value.trim(),body=byId('message').value.trim();
 if(!body){statusLine.textContent='Please enter your message.';byId('message').focus();return}
 return {subject:'SellerKit India • '+byId('topic').value+(name?' • '+name:''),body}
}
form.onsubmit=e=>{e.preventDefault();const d=draft();if(!d)return;
 statusLine.textContent='Send the draft in your email app. If it did not open, copy the draft and email '+to+'.';
 location.href='mailto:'+to+'?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.body)};
byId('copyDraft').onclick=async()=>{const d=draft();if(!d)return;
const text='To: '+to+'\nSubject: '+d.subject+'\n\n'+d.body;
try{await navigator.clipboard.writeText(text);statusLine.textContent='Draft copied. Paste it into your email app to send.'}
catch{const box=document.createElement('textarea');box.readOnly=true;box.value=text;box.setAttribute('aria-label','Email draft');statusLine.textContent='Copy the draft below into your email app.';statusLine.append(box);box.select()}};
form.oninput=()=>statusLine.textContent=''
}

