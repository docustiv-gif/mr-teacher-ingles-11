const assert=require('node:assert/strict'),{readFileSync}=require('node:fs'),{runInNewContext}=require('node:vm'),{webcrypto}=require('node:crypto');
const page=readFileSync(__dirname+'/Practica_Ingles_11.html','utf8');
class Element{
  constructor(){this.listeners={};this.children=[];this.value='';this.textContent='';}
  addEventListener(k,fn){this.listeners[k]=fn;}
  dispatch(k){this.listeners[k]?.({preventDefault(){}});}
  replaceChildren(){this.children=[];}
  append(...nodes){this.children.push(...nodes);}
  focus(){document.activeElement=this;}
}
const elements=Object.fromEntries([...page.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element()]));
for(const id of ['juego','resultado','error'])elements[id].hidden=true;
const document={getElementById:id=>elements[id],createElement:()=>new Element(),createTextNode:x=>x};
const scope={document,crypto:webcrypto};
runInNewContext(page.match(/<script>([\s\S]+)<\/script>/)[1],scope);
const click=(id,event='click')=>elements[id].dispatch(event);
elements.codigo.value='11A-07';click('formulario','submit');
assert.equal(elements.juego.hidden,false);assert.match(elements.progreso.textContent,/Pregunta 1 de 8/);
click('siguiente');assert.equal(elements.error.hidden,false);
const form=scope.MotorEN11.makeForm(scope.BancoEN11,'11A-07');
for(let i=0;i<form.questions.length;i++){
  assert.match(elements.progreso.textContent,new RegExp('Pregunta '+(i+1)+' de 8'));
  const item=form.questions[i], option=form.key[item.id].answer;
  assert.equal(elements.opciones.children.length,4);
  elements.opciones.children[option].children[0].dispatch('change');
  if(i===1){click('anterior');assert.match(elements.progreso.textContent,/Pregunta 1 de 8/);assert.equal(elements.opciones.children[form.key[form.questions[0].id].answer].children[0].checked,true);click('siguiente');}
  click('siguiente');
}
assert.equal(elements.nota.textContent,'8 de 8 correctas');
assert.equal(elements.revision.children.length,8);
click('reiniciar');assert.equal(elements.inicio.hidden,false);assert.equal(elements.codigo.value,'');
click('azar');assert.match(elements.progreso.textContent,/Versión [0-9A-F]{12}$/);
console.log('Flujo de interfaz simulado: inicio, validación, anterior, 8 respuestas, calificación, revisión, reinicio y versión al azar.');
