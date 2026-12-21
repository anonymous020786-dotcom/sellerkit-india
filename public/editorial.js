const byId=id=>document.getElementById(id);
if(byId('blogQuery')){
 const filter=()=>{let count=0;for(const card of document.querySelectorAll('.postCard')){
 const topic=byId('topicFilter').value;
 card.hidden=!!(topic&&card.dataset.topic!==topic)||!byId('blogQuery').value.trim().toLowerCase().split(/\s+/).every(w=>[...card.querySelectorAll('b,h3,p,span,small')].map(e=>e.textContent).join(' ').toLowerCase().split(/[^a-z0-9]+/).some(token=>token.startsWith(w)));
 if(!card.hidden)count++}
 byId('articlesFound').textContent=count?count+(count===1?' article':' articles'):'No matches. Try another topic.'};
 byId('topicFilter').onchange=byId('blogQuery').oninput=filter;filter()
}else{
const form=document.querySelector('.compose'),statusLine=byId('draftStatus'),to='contact@zestcommerce.in',send=byId('sendMessage');
let busy=false;
function report(text,kind=''){
 statusLine.dataset.kind=kind;
 statusLine.textContent=text;
}
function readMessage(){
 const fields={name:byId('sender').value.trim(),email:byId('reply').value.trim(),topic:byId('topic').value,reference:byId('subject').value.trim(),message:byId('message').value.trim()};
 if(!fields.message){report('Please enter your message.','error');byId('message').focus();return}
 return fields;
}
send.disabled=false;
form.onsubmit=async event=>{
 event.preventDefault();
 if(busy||!form.reportValidity()||byId('companySite').value)return;
 const fields=readMessage();if(!fields)return;
 busy=true;send.disabled=true;send.textContent='Sending…';
 const controls=Array.from(form.querySelectorAll('input,select,textarea,button')).filter(el=>!el.disabled);
 controls.forEach(el=>el.disabled=true);
 report('Submitting your message…');
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),45000);
 try{
  const res=await fetch('https://formsubmit.co/ajax/'+to,{
   method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
   credentials:'omit',referrerPolicy:'strict-origin-when-cross-origin',signal:controller.signal,
   body:JSON.stringify({...fields,_subject:'SellerKit India website enquiry',_honey:''})
  });
  const data=await res.json();
  if(/activat|confirm your email|verify your email/i.test(data.message||'')){
   report('The contact mailbox is awaiting activation. Please copy your message and email '+to+' directly.','error');return;
  }
  if(!res.ok||!(data.success===true||data.success==='true'))throw new Error();
  form.reset();report('Thank you. Your message was accepted for delivery. Replies will go to the email address you entered.','ok');
 }catch{
  report('We could not confirm submission. Your message is still here. Try again later or copy it and email '+to+'.','error');
 }finally{
  clearTimeout(timeout);controls.forEach(el=>el.disabled=false);send.disabled=false;send.textContent='Send message';busy=false;
 }
};
byId('copyDraft').onclick=async()=>{
 const d=readMessage();if(!d)return;
 const text=['To: '+to,'Topic: '+d.topic,d.reference,d.name,d.email,'',d.message].join('\n');
 try{await navigator.clipboard.writeText(text);report('Message copied. It has not been sent.')}
 catch{const box=document.createElement('textarea');box.readOnly=true;box.value=text;box.setAttribute('aria-label','Message to copy');report('Select and copy the text below.');statusLine.append(box);box.select()}
};
form.oninput=()=>{if(!busy)report('')};
}
