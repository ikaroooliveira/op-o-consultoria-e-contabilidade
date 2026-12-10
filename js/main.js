/* Configuração central: edite aqui telefone, textos e listas (o painel admin usará as mesmas estruturas). */
const CFG = { wa: '554520370707', waMsg: { pt: 'Olá! Gostaria de falar com a Opção Consultoria e Contabilidade.', en: 'Hello! I would like to talk to Opção Consultoria e Contabilidade.' }, ga4: '' /* ex.: 'G-XXXXXXX' (só carrega após consentimento) */ };
const SERVICES = [
 ['Contabilidade empresarial','Registro e organização das contas da empresa, com balanços e relatórios para você enxergar o negócio.','Business accounting','Recording and organizing the company’s accounts, with statements and reports to give you a clear view of the business.'],
 ['Departamento pessoal','Admissões, rescisões, férias e obrigações trabalhistas em dia.','Payroll administration','Hiring, terminations, vacations and labor obligations kept up to date.'],
 ['Recursos humanos','Apoio na gestão das pessoas e dos processos internos da empresa.','Human resources','Support for managing people and internal processes.'],
 ['Folha de pagamento','Cálculo de salários, encargos e benefícios, com recibos e guias.','Payroll','Calculation of salaries, charges and benefits, with payslips and tax slips.'],
 ['Abertura e encerramento de empresas','Todo o processo para abrir ou encerrar um CNPJ de forma correta.','Company opening and closing','The full process to open or close a company correctly.'],
 ['Regularização de empresas','Colocamos pendências fiscais e cadastrais em ordem.','Company regularization','We settle tax and registration pending issues.'],
 ['Planejamento tributário','Análise do melhor enquadramento para pagar o imposto devido, dentro da lei.','Tax planning','Analysis of the best tax regime to pay what is due, within the law.'],
 ['Imposto de Renda – pessoa física','Declaração anual completa, com orientação sobre deduções e prazos.','Individual income tax','Complete annual return, with guidance on deductions and deadlines.'],
 ['Imposto de Renda – pessoa jurídica','Apuração e entrega das obrigações de imposto de renda da empresa.','Corporate income tax','Calculation and filing of the company’s income tax obligations.'],
 ['Consultoria financeira','Análise de receitas, custos e fluxo de caixa para decisões mais seguras.','Financial consulting','Analysis of revenue, costs and cash flow for safer decisions.'],
 ['Consultoria empresarial','Orientação para organizar, planejar e fazer a empresa crescer.','Business consulting','Guidance to organize, plan and grow your company.'],
 ['Legalização e documentação','Licenças, alvarás, certidões e registros necessários.','Legalization and documents','Licenses, permits, certificates and required registrations.'],
 ['Outros serviços','Tem outra necessidade contábil? Fale com a gente.','Other services','Have another accounting need? Talk to us.']
];
const T = {
pt:{skip:'Ir para o conteúdo',n1:'Início',n2:'Sobre nós',n3:'Serviços',n4:'Nossa equipe',n5:'Contato',h1a:'Contas em ordem.',h1b:'Decisões mais seguras.',lead:'Contabilidade e consultoria para empresas e pessoas físicas, com acompanhamento próximo e linguagem clara.',cta:'Falar pelo WhatsApp',cta2:'Ver serviços',quote:'Cuidamos dos números para você cuidar do que realmente importa.',s1t:'Sobre nós',s1a:'A Opção Consultoria e Contabilidade atua em Nova Santa Rosa, no Paraná, com contabilidade e consultoria empresarial para empresas de diferentes portes e para pessoas físicas.',s1b:'Nosso compromisso é atender cada cliente com atenção, organização e acompanhamento contínuo, com a qualificação de uma equipe dedicada à contabilidade.',s2t:'Nossos serviços',s3t:'Nossa equipe',s4t:'Depoimentos',s5t:'Contato',c1:'Telefone e WhatsApp',c2:'Endereço',c3:'Atendimento',c3v:'Segunda a sexta, 08h–12h e 13h30–18h',f1:'Nome',f2:'Telefone',f3:'Mensagem',f4:'Continuar no WhatsApp',f5:'Ao continuar, abriremos o WhatsApp com sua mensagem preenchida. O envio só acontece quando você tocar em “enviar” na conversa.',s6t:'Localização',map:'Abrir no Google Maps',priv:'Política de privacidade',rights:'Todos os direitos reservados.',pt:'Política de privacidade',close:'Fechar',role:'Cargo ou função',name:'Nome do profissional',soon:'Formação e apresentação em breve.',e1:'Informe seu nome.',e2:'Informe um telefone com DDD.',e3:'Escreva uma mensagem.',ok:'Abrimos o WhatsApp. Para concluir, toque em “enviar” na conversa.',lbl:{n:'Nome',t:'Telefone',m:'Mensagem'},
 priv_html:'<p>Esta política explica como a Opção Consultoria e Contabilidade trata dados pessoais, conforme a LGPD (Lei 13.709/2018).</p><p><b>Dados utilizados:</b> nome, telefone e mensagem que você digitar no formulário de contato.</p><p><b>Finalidade:</b> apenas iniciar uma conversa de atendimento pelo WhatsApp. O site não armazena esses dados em servidor: eles são enviados diretamente à conversa que você abrir.</p><p><b>Compartilhamento:</b> o WhatsApp (Meta) trata os dados conforme suas próprias políticas. Não vendemos dados.</p><p><b>Seus direitos:</b> acesso, correção e exclusão podem ser solicitados pelo e-mail opccontabilidadecontato@gmail.com.</p><p><b>Cookies e métricas:</b> ferramentas de análise só serão ativadas mediante o seu consentimento.</p>'},
en:{skip:'Skip to content',n1:'Home',n2:'About us',n3:'Services',n4:'Our team',n5:'Contact',h1a:'Accounts in order.',h1b:'Safer decisions.',lead:'Accounting and consulting for companies and individuals, with close support and plain language.',cta:'Chat on WhatsApp',cta2:'See services',quote:'We take care of the numbers so you can take care of what truly matters.',s1t:'About us',s1a:'Opção Consultoria e Contabilidade operates in Nova Santa Rosa, Paraná (Brazil), providing accounting and business consulting to companies of different sizes and to individuals.',s1b:'Our commitment is to serve every client with care, organization and ongoing support, backed by a team dedicated to accounting.',s2t:'Our services',s3t:'Our team',s4t:'Testimonials',s5t:'Contact',c1:'Phone and WhatsApp',c2:'Address',c3:'Opening hours',c3v:'Monday to Friday, 8 am–12 pm and 1:30–6 pm',f1:'Name',f2:'Phone',f3:'Message',f4:'Continue on WhatsApp',f5:'By continuing, WhatsApp will open with your message filled in. It is only sent when you tap “send” in the chat.',s6t:'Location',map:'Open in Google Maps',priv:'Privacy policy',rights:'All rights reserved.',pt:'Privacy policy',close:'Close',role:'Role',name:'Professional name',soon:'Education and bio coming soon.',e1:'Please enter your name.',e2:'Please enter a phone number with area code.',e3:'Please write a message.',ok:'WhatsApp opened. To finish, tap “send” in the chat.',lbl:{n:'Name',t:'Phone',m:'Message'},
 priv_html:'<p>This policy explains how Opção Consultoria e Contabilidade handles personal data under Brazil’s LGPD (Law 13.709/2018).</p><p><b>Data used:</b> the name, phone and message you type in the contact form.</p><p><b>Purpose:</b> only to start a service conversation on WhatsApp. This site does not store the data on a server: it goes straight to the chat you open.</p><p><b>Sharing:</b> WhatsApp (Meta) processes data under its own policies. We do not sell data.</p><p><b>Your rights:</b> access, correction and deletion can be requested at opccontabilidadecontato@gmail.com.</p><p><b>Cookies and analytics:</b> analytics tools will only be enabled with your consent.</p>'}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let lang='pt';try{lang=localStorage.getItem('lang')||(navigator.language||'').startsWith('en')?'en':'pt';const sv=localStorage.getItem('lang');if(sv)lang=sv}catch(e){}
const waUrl=t=>`https://wa.me/${CFG.wa}?text=${encodeURIComponent(t)}`;
/* Equipe: foto em /img (sem foto = iniciais; quando chegar, troque file:null por file:'NOME.png').
   cats: rh | contabil | fiscal (quem não tem categoria aparece só em "Todos"). */
const TEAM=[
  {name:'Marlice Wutzke',file:null,role:{pt:'Gerência',en:'Management'},cats:[]},
  {name:'Cleiton Egewarth',file:'CLEITON.png',role:{pt:'Recursos Humanos e Departamento Pessoal',en:'Human Resources and Payroll'},cats:['rh']},
  {name:'Atrine Kleis',file:null,role:{pt:'Contábil',en:'Accounting'},cats:['contabil']},
  {name:'Patricia Roscamp',file:'PATRICIA.png',role:{pt:'Recursos Humanos e Departamento Pessoal',en:'Human Resources and Payroll'},cats:['rh']},
  {name:'Cinthia Camposano',file:'CINTHIA.png',role:{pt:'Contábil',en:'Accounting'},cats:['contabil']},
  {name:'Josilaine da Silva',file:'JOSI.png',role:{pt:'Fiscal',en:'Tax'},cats:['fiscal']},
  {name:'Ikaro Oliveira',file:'IKARO.png',role:{pt:'Recursos Humanos e Departamento Pessoal',en:'Human Resources and Payroll'},cats:['rh']},
  {name:'Alessandra Moraes',file:'ALE.png',role:{pt:'Fiscal',en:'Tax'},cats:['fiscal']},
  {name:'Rosecler Cordeiro',file:'ROSE.png',role:{pt:'Fiscal e Contábil',en:'Tax and Accounting'},cats:['fiscal','contabil']}
];
const TEAM_CATS=[
  {id:'all',pt:'Todos',en:'All'},
  {id:'rh',pt:'RH e Depto. Pessoal',en:'HR and Payroll'},
  {id:'contabil',pt:'Contábil',en:'Accounting'},
  {id:'fiscal',pt:'Fiscal',en:'Tax'}
];
let teamFilter='all';
const initials=n=>n.split(' ').filter(w=>w.length>2).slice(0,2).map(w=>w[0]).join('').toUpperCase();
function renderTeam(){
  $('#teamFilter').innerHTML=TEAM_CATS.map(c=>`<button type="button" data-cat="${c.id}" aria-pressed="${c.id===teamFilter}">${c[lang]}</button>`).join('');
  $$('#teamFilter button').forEach(b=>b.onclick=()=>{teamFilter=b.dataset.cat;renderTeam()});
  $('#teamList').innerHTML=TEAM.filter(m=>teamFilter==='all'||m.cats.includes(teamFilter)).map(m=>`<article class="member rv"><div class="ph${m.file?' has-img':''}">${m.file?`<img src="img/${m.file}" alt="${m.name}" width="320" height="320" loading="lazy">`:`<span aria-hidden="true">${initials(m.name)}</span>`}</div><h3>${m.name}</h3><p>${m.role[lang]}</p></article>`).join('');
  observe();
}
function render(){
  const d=T[lang];document.documentElement.lang=lang==='pt'?'pt-BR':'en';
  $$('[data-i]').forEach(e=>{const v=d[e.dataset.i];if(v)e.textContent=v});
  $('#svcList').innerHTML=SERVICES.map(s=>{const i=lang==='pt'?0:2;return`<li class="rv"><div><h3>${s[i]}</h3><p>${s[i+1]}</p></div></li>`}).join('');
  renderTeam();
  $('#privBody').innerHTML=d.priv_html;
  $('#heroWa').href=$('#waFloat').href=waUrl(CFG.waMsg[lang]);
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  document.title=lang==='pt'?'Opção Consultoria e Contabilidade | Nova Santa Rosa – PR':'Opção Consultoria e Contabilidade | Nova Santa Rosa, Paraná';
  observe();
}
$$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem('lang',lang)}catch(e){}render()});
/* animações de entrada (respeita prefers-reduced-motion via CSS) */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function observe(){$$('.rv').forEach(e=>io.observe(e))}
/* menu mobile e rolagem */
const nav=$('#nav'),bg=$('#burger');bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
$$('nav a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded',false)});
const links=$$('nav a[href^="#"]');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));
const tt=$('#toTop');addEventListener('scroll',()=>{tt.hidden=scrollY<600},{passive:true});tt.onclick=()=>scrollTo({top:0});
/* formulário -> WhatsApp (sem falsa confirmação de envio) */
const fm=$('#form'),st=$('#formMsg');
fm.onsubmit=e=>{e.preventDefault();const d=T[lang],f=new FormData(fm);
  if(f.get('site'))return; /* honeypot anti-spam */
  const n=(f.get('nome')||'').trim(),t=(f.get('tel')||'').replace(/\D/g,''),m=(f.get('msg')||'').trim();
  const err=n.length<2?d.e1:(t.length<10||t.length>13)?d.e2:m.length<3?d.e3:'';
  if(err){st.textContent=err;return}
  const txt=`${d.lbl.n}: ${n}\n${d.lbl.t}: ${(f.get('tel')||'').trim()}\n${d.lbl.m}: ${m.slice(0,800)}`;
  window.open(waUrl(txt),'_blank','noopener');st.textContent=d.ok;fm.reset()};
/* política de privacidade */
const dg=$('#priv');$('#privBtn').onclick=()=>dg.showModal();$('#privClose').onclick=()=>dg.close();
$('#yr').textContent=new Date().getFullYear();
render();
