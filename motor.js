// Motor independiente. Los códigos de versión no deben contener nombres o documentos.
(function (root) {
  'use strict';
  const areas = Object.freeze(['avisos','conversaciones','lectura','uso']);
  const levels = Object.freeze(['base','reto']);
  function seedNumber(value) {
    let hash=2166136261;
    for (const char of value) { hash ^= char.codePointAt(0); hash=Math.imul(hash,16777619); }
    return hash>>>0;
  }
  function rng(seed) {
    let n=seedNumber(seed);
    return () => {
      let t=n=(n+0x6d2b79f5)>>>0;
      t=Math.imul(t^(t>>>15),t|1);
      t^=t+Math.imul(t^(t>>>7),t|61);
      return ((t^(t>>>14))>>>0)/4294967296;
    };
  }
  function shuffle(values, random) {
    const out=[...values];
    for (let i=out.length-1;i>0;i--) {
      const j=Math.floor(random()*(i+1));
      [out[i],out[j]]=[out[j],out[i]];
    }
    return out;
  }
  function checkBank(bank) {
    if (!Array.isArray(bank)) throw new TypeError('El banco debe ser una lista.');
    const ids=new Set(), groups=[];
    for(const q of bank) {
      if(!q || !['id','context','prompt','correct','explanation'].every(k=>typeof q[k]==='string' && q[k].trim())
         || !areas.includes(q.area)||!levels.includes(q.level)|| ids.has(q.id)
         || !Array.isArray(q.alternatives)||q.alternatives.length!==3
         || !q.alternatives.every(s=>typeof s==='string' && s.trim())
         || new Set([q.correct,...q.alternatives].map(s=>s.trim().toLowerCase())).size!==4)
        throw new Error('Ítem incompleto o repetido: '+(q?.id??'sin ID'));
      ids.add(q.id);
    }
    for(const area of areas) for(const level of levels) {
      const group=bank.filter(q=>q.area===area&&q.level===level).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
      if(group.length<2) throw new Error('Faltan ítems de '+area+' / '+level);
      groups.push(group);
    }
    return groups;
  }
  function makeForm(bank, code) {
    if(typeof code!=='string'||!code.trim()||code.length>80) throw new Error('Usa un código de versión de 1 a 80 caracteres.');
    code=code.trim();
    const random=rng('en11-v1|'+code), groups=checkBank(bank);
    const selected=shuffle(groups.map(g=>g[Math.floor(random()*g.length)]),random);
    const key=Object.create(null);
    const questions=selected.map(q=>{
      const options=shuffle([q.correct,...q.alternatives],random);
      key[q.id]={answer:options.indexOf(q.correct),explanation:q.explanation};
      const {id,area,level,context,prompt}=q;
      return {id,area,level,context,prompt,options};
    });
    return {code,questions,key};
  }
  function grade(form,responses={}) {
    const details=form.questions.map(q=>{
      const picked=Object.hasOwn(responses,q.id)? responses[q.id] : null;
      const answer=Number.isInteger(picked)&&picked>=0&&picked<q.options.length?picked:null;
      const {answer:correct,explanation}=form.key[q.id];
      return {id:q.id,answer,correct,ok:answer===correct,explanation};
    });
    return {score:details.filter(q=>q.ok).length,total:details.length,unanswered:details.filter(q=>q.answer===null).length,details};
  }
  const api=Object.freeze({areas,levels,checkBank,makeForm,grade});
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.MotorEN11=api;
})(globalThis);
