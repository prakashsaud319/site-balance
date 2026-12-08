import {calculate} from './calculator.js';
const form=document.querySelector('#inputs'), save=document.querySelector('#save');
const output=document.querySelector('#results'), error=document.querySelector('#error');
const options=[]; let current=null, serial=0;
const format=n=>new Intl.NumberFormat('en',{maximumFractionDigits:2}).format(n);
function run(event){
  event?.preventDefault(); current=null; save.disabled=true; error.textContent='';
  document.querySelector('#warnings').textContent='';
  try{
    if(!form.checkValidity()) throw new Error('Complete all fields with valid values.');
    const input=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,Number(v)]));
    const r=calculate(input); current=r; save.disabled=false;
    const dl=document.createElement('dl');
    for(const [title,value] of [['Site area',`${format(r.siteArea)} m²`],['Envelope area',`${format(r.envelopeArea)} m²`],['Coverage',`${format(r.coverage)}%`],['Open space',`${format(r.openArea)} m²`],['Total floor area',`${format(r.floorArea)} m²`],['Floor area ratio',format(r.far)]]){
      const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=title;dd.textContent=value;dl.append(dt,dd);
    }
    output.replaceChildren(dl);document.querySelector('#warnings').textContent=r.warnings.join(' ');
    const scale=Math.min(340/input.width,190/input.depth), x=(400-input.width*scale)/2,y=(240-input.depth*scale)/2;
    for(const [id,attrs] of [['site',{x,y,width:input.width*scale,height:input.depth*scale}],['envelope',{x:x+Math.min(input.left,input.width)*scale,y:y+Math.min(input.front,input.depth)*scale,width:r.envelopeWidth*scale,height:r.envelopeDepth*scale}]])
      for(const [k,v] of Object.entries(attrs))document.getElementById(id).setAttribute(k,String(v));
    document.querySelector('svg').style.visibility='visible';
  }catch(e){error.textContent=e.message;output.replaceChildren();document.querySelector('svg').style.visibility='hidden';}
}
function renderOptions(){
  document.querySelector('#comparison').replaceChildren(...options.map(r=>{
    const row=document.createElement('tr');
    for(const value of [r.label,`${format(r.coverage)}%`,`${format(r.openArea)} m²`,`${format(r.floorArea)} m²`,format(r.far)]){const cell=document.createElement('td');cell.textContent=value;row.append(cell);}
    return row;
  }));
}
form.addEventListener('submit',run);
form.addEventListener('input',()=>{current=null;save.disabled=true;output.replaceChildren();document.querySelector('#warnings').textContent='';document.querySelector('svg').style.visibility='hidden';});
save.addEventListener('click',()=>{if(current){options.push({...current,label:`Option ${++serial}`});if(options.length>2)options.shift();renderOptions();}});
document.querySelector('#clear').addEventListener('click',()=>{options.length=0;renderOptions();});
run();
