const test=require('node:test'),assert=require('node:assert/strict'),bank=require('./banco'),api=require('./motor');
const combinations=code=>api.makeForm(bank,code).questions.map(q=>q.id).sort().join('|');
test('24 ejercicios únicos con dos niveles para cada una de las cuatro habilidades',()=>{
  assert.equal(bank.length,24);
  assert.deepEqual(api.checkBank(bank).map(g=>g.length),Array(8).fill(3));
});
test('el código reproduce el cuestionario incluso si se reorganiza el banco',()=>{
  assert.deepEqual(api.makeForm(bank,'11A-07'),api.makeForm([...bank].reverse(),'11A-07'));
});
test('el código cambia el contenido, no solo el orden',()=>{
  assert.notEqual(combinations('11A-07'),combinations('11A-08'));
  assert.ok(new Set(Array.from({length:60},(_,i)=>combinations('grupo-'+i))).size>=55);
});
test('cada versión contiene dos preguntas por habilidad, y una de cada nivel',()=>{
  for(let i=0;i<75;i++){
    const {questions}=api.makeForm(bank,'11A-'+i);
    assert.equal(questions.length,8);
    for(const area of api.areas)assert.deepEqual(questions.filter(q=>q.area===area).map(q=>q.level).sort(),['base','reto']);
    for(const q of questions){
      assert.equal(new Set(q.options).size,4);assert.equal(q.correct,undefined);
    }
  }
});
test('califica correctamente tras barajar y contabiliza omisiones y valores inválidos',()=>{
  const f=api.makeForm(bank,'revision');const answers=Object.fromEntries(f.questions.map(q=>[q.id,f.key[q.id].answer]));
  assert.equal(api.grade(f,answers).score,8);
  answers[f.questions[0].id]=99;
  answers[f.questions[1].id]=(f.key[f.questions[1].id].answer+1)%4;
  const result=api.grade(f,answers);assert.equal(result.score,6);assert.equal(result.unanswered,1);
});
test('rechaza bancos incompletos, opciones duplicadas y códigos vacíos',()=>{
  assert.throws(()=>api.checkBank(bank.slice(4)));assert.throws(()=>api.checkBank([...bank,bank[0]]));
  const clone=structuredClone(bank);clone[0].alternatives[0]=clone[0].correct;assert.throws(()=>api.checkBank(clone));
  assert.throws(()=>api.makeForm(bank,''));
});
