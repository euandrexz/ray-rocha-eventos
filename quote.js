(function(root){
  'use strict';
  const EVENTS=['Casamento','15 anos','Formatura','Outro evento'];
  const SERVICES=['Decoração da cerimônia','Decoração da festa / recepção','Decoração da cerimônia e recepção','Quero orientação da equipe'];
  const clean=value=>String(value??'').replace(/[\r\n]+/g,' ').trim();
  function localDate(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);}
  function validate(data,today=localDate()){
    const errors={};
    if(clean(data.name).length<2) errors.name='Informe seu nome com pelo menos 2 caracteres.';
    else if(clean(data.name).length>80) errors.name='Use até 80 caracteres para o nome.';
    if(!EVENTS.includes(data.event)) errors.event='Escolha o tipo de celebração.';
    if(!SERVICES.includes(data.service)) errors.service='Escolha o serviço ou peça orientação da equipe.';
    if(data.date){
      const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(data.date);
      const parsed=match?new Date(data.date+'T12:00:00Z'):null;
      if(!parsed||Number.isNaN(parsed.getTime())||parsed.toISOString().slice(0,10)!==data.date) errors.date='Informe uma data válida.';
      else if(data.date<today) errors.date='Escolha uma data a partir de hoje ou deixe em branco.';
    }
    if(data.guests && (!/^\d+$/.test(String(data.guests))||Number(data.guests)<1||Number(data.guests)>10000)) errors.guests='Informe de 1 a 10.000 convidados, sem casas decimais.';
    return errors;
  }
  function message(data){
    const date=data.date?data.date.split('-').reverse().join('/'):'Ainda não definida';
    return ['Olá, equipe Ray Rocha! Meu nome é '+clean(data.name)+'.','Gostaria de conversar sobre a decoração do meu evento.','','Celebração: '+data.event,'Serviço: '+data.service,'Data: '+date,'Convidados: '+(data.guests||'Ainda não definido'),'Local / cidade: '+(clean(data.location)||'Ainda não definido'),...(clean(data.notes)?['','Minhas ideias: '+clean(data.notes)]:[]),'','Podemos conversar sobre as possibilidades e o orçamento?'].join('\n');
  }
  function whatsappUrl(data){return 'https://wa.me/556296109188?text='+encodeURIComponent(message(data));}
  const api={validate,message,whatsappUrl,localDate};
  if(typeof module==='object'&&module.exports) module.exports=api;else root.RayQuote=api;
})(typeof window!=='undefined'?window:globalThis);
