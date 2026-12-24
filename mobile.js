const root=document.querySelector('converse-root')
const viewport=window.visualViewport
function fit(){
 if(viewport && viewport.scale===1)document.body.style.setProperty('--screen',viewport.height+'px')
}
fit()
viewport?.addEventListener('resize',fit)
function refresh(){
 const login=root.querySelector('converse-login-form')
 if(login && !login.parentElement.querySelector('.welcome')){
  const panel=document.createElement('header')
  panel.className='welcome'
  panel.innerHTML='<a href="./">← Conversa</a><strong>Entrar no chat</strong>Use apenas o nome antes de @xmpp.jp.'
  login.before(panel)
  const signup=document.createElement('a')
  signup.href='https://www.xmpp.jp/signup'
  signup.target='_blank'
  signup.rel='noopener noreferrer'
  signup.className='signup'
  signup.textContent='Criar conta no XMPP.jp'
  login.after(signup)
 }
 const modal=root.querySelector("converse-add-contact-modal")
 if(modal){
  const input=modal.querySelector("input[name=jid]")
  if(input)input.placeholder="apelido ou nome@servidor"
  for(const el of modal.querySelectorAll("small,button,.modal-title,label")){
   const map={"Use commas to separate multiple values":"Separe os grupos com vírgulas.","Close":"Fechar","Adicionar um Contato":"Adicionar amigo","Endereço XMPP:":"Apelido (XMPP.jp) ou endereço XMPP:"}
   if(!el.children.length && map[el.textContent.trim()])el.textContent=map[el.textContent.trim()]
  }
 }
 const roster=root.querySelector('converse-roster')
 const button=root.querySelector('#friend')
 if(!roster){button?.remove();return}
 if(button)return
 const add=document.createElement('button')
 add.type='button'
 add.id='friend'
 add.textContent='＋ Adicionar amigo'
 add.onclick=ev=>root.querySelector('converse-roster')?.showAddContactModal(ev)
 roster.before(add)
}
new MutationObserver(refresh).observe(root,{subtree:true,childList:true})
refresh()
root.addEventListener('submit',ev=>{
 if(!ev.target.matches('.add-xmpp-contact'))return
 const jid=ev.target.elements.namedItem('jid')
 if(!jid || jid.type==='hidden')return
 const name=jid.value.trim()
 jid.value=name && !name.includes('@') ? name+'@xmpp.jp' : name
},true)
