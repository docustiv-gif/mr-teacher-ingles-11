const {readFileSync,writeFileSync}=require('node:fs');
const base=__dirname+'/';
let html=readFileSync(base+'interfaz.html','utf8');
for(const [marker,file] of [['/*__BANCO__*/','banco.js'],['/*__MOTOR__*/','motor.js']]){
  const script=readFileSync(base+file,'utf8');
  if(/<\/script/i.test(script))throw new Error('Código incompatible con el HTML autocontenido.');
  html=html.replace(marker,()=>script);
}
writeFileSync(base+'Practica_Ingles_11.html',html);
