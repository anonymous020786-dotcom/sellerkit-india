const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('public/editorial.js','utf8');
function simulate(fetch){
 const els = Object.fromEntries(['sender','reply','topic','subject','message','companySite','sendMessage','draftStatus','copyDraft'].map(id=>[id,{dataset:{},value:'',focus(){}}]));
 const form = {querySelectorAll:()=>Object.values(els),reportValidity:()=>true,reset(){els.message.value=''}};
 const document={getElementById:id=>els[id],querySelector:()=>form};
 vm.runInNewContext(source,{document,fetch,setTimeout,clearTimeout,AbortController});
 els.message.value='Sample enquiry';els.reply.value='test@example.org';
 return {els,submit:()=>form.onsubmit({preventDefault(){}})};
}
test('Accepts one submission, keeps reply address, resets only on acceptance',async()=>{
 let count=0;
 const {els,submit}=simulate(async (url,req)=>{
  count++;assert.equal(url,'https://formsubmit.co/ajax/contact@zestcommerce.in');
  assert.equal(JSON.parse(req.body).email,'test@example.org');
  return {ok:true,json:async()=>({success:'true'})}
 });
 await Promise.all([submit(),submit()]);
 assert.equal(count,1);assert.equal(els.message.value,'');assert.equal(els.draftStatus.dataset.kind,'ok');
});
for(const [label,result] of Object.entries({activation:{success:'false',message:'This form needs Activation.'},denied:{success:false},offline:null})){
 test(label+' preserves message and restores controls',async()=>{
  const {els,submit}=simulate(async()=>{if(!result)throw Error();return {ok:true,json:async()=>result}});
  await submit();assert.equal(els.message.value,'Sample enquiry');assert.equal(els.sendMessage.disabled,false);assert.equal(els.draftStatus.dataset.kind,'error');
 });
}
test('Rejects whitespace and honeypot without making a request',async()=>{
 let n=0;const {els,submit}=simulate(async()=>{n++});
 els.message.value='  ';await submit();els.message.value='Hello';els.companySite.value='Spam';await submit();assert.equal(n,0);
});
