'use strict';
// รันในเครื่อง: node dev-server.js  (ใช้ Redis ถ้าตั้ง env vars ไว้ ไม่งั้นเก็บในหน่วยความจำ)
const http=require('http'),fs=require('fs'),path=require('path');
const api=require('./api/game');
const port=process.env.PORT||3000;
http.createServer((req,res)=>{
  if(req.url.split('?')[0]==='/api/game'){
    let s='';req.on('data',c=>s+=c);req.on('end',()=>{try{req.body=s?JSON.parse(s):{};}catch(e){req.body={};}api(req,res);});
    return;
  }
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.end(fs.readFileSync(path.join(__dirname,'index.html')));
}).listen(port,'0.0.0.0',()=>console.log('http://localhost:'+port));
