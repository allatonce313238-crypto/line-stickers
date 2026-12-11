'use strict';
// ที่เก็บข้อมูลห้อง: ใช้ Upstash Redis (REST) ถ้ามี env vars, ไม่งั้นเก็บในหน่วยความจำ (ใช้ทดสอบในเครื่องเท่านั้น)
const URL_=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL||'';
const TOKEN=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN||'';
const kind=(URL_&&TOKEN)?'redis':'memory';

const mem=new Map(); // key -> string | Map(field->string)
function memCmd(c){
  const op=String(c[0]).toUpperCase();
  switch(op){
    case 'GET':{const v=mem.get(c[1]);return typeof v==='string'?v:null;}
    case 'SET':mem.set(c[1],String(c[2]));return 'OK';
    case 'DEL':{let n=0;for(let i=1;i<c.length;i++)if(mem.delete(c[i]))n++;return n;}
    case 'HSET':{let m=mem.get(c[1]);if(!(m instanceof Map)){m=new Map();mem.set(c[1],m);}let n=0;for(let i=2;i+1<c.length;i+=2){if(!m.has(c[i]))n++;m.set(c[i],String(c[i+1]));}return n;}
    case 'HDEL':{const m=mem.get(c[1]);let n=0;if(m instanceof Map)for(let i=2;i<c.length;i++)if(m.delete(c[i]))n++;return n;}
    case 'HGETALL':{const m=mem.get(c[1]);const out=[];if(m instanceof Map)m.forEach((v,k)=>{out.push(k,v);});return out;}
    default:throw new Error('unsupported '+op);
  }
}

async function pipeline(cmds){
  if(kind==='memory')return cmds.map(memCmd);
  const r=await fetch(URL_.replace(/\/$/,'')+'/pipeline',{
    method:'POST',
    headers:{Authorization:'Bearer '+TOKEN,'Content-Type':'application/json'},
    body:JSON.stringify(cmds)
  });
  if(!r.ok)throw new Error('redis http '+r.status);
  const arr=await r.json();
  return arr.map(x=>{if(x&&x.error)throw new Error('redis: '+x.error);return x.result;});
}
function toObj(flat){const o={};if(Array.isArray(flat))for(let i=0;i+1<flat.length;i+=2)o[flat[i]]=flat[i+1];return o;}
function reset(){mem.clear();}
module.exports={kind,pipeline,toObj,reset};
