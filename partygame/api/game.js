'use strict';
const {QS,DARES,CATS}=require('../lib/content');
const store=require('../lib/store');

const P='pg1:';
const K_PLAYERS=P+'players', K_HB=P+'hb', K_STATE=P+'state', K_VOTES=P+'votes';
const ALIVE_MS=30000, PRUNE_MS=10*60*1000, MAX_PLAYERS=6, MIN_PLAYERS=2;

function rng(seed){ // mulberry32 — ผลซ้ำได้จาก seed เดียวกัน กันสุ่มต่างกันถ้ามีคนยิงพร้อมกัน
  let a=seed>>>0;
  return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
}
function shuffle(arr,r){arr=arr.slice();for(let i=arr.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;}
function parse(s,d){try{return s?JSON.parse(s):d;}catch(e){return d;}}
const DEFAULT_STATE={mode:'lobby',drink:false,seq:0,usedQ:[],hostId:null};

async function handle(b){
  const now=Date.now();
  const id=String(b.id||'');
  if(!/^[A-Za-z0-9_-]{6,40}$/.test(id))return {error:'bad id'};
  const action=String(b.action||'poll');

  // โหลดข้อมูล + ส่ง heartbeat ใน round trip เดียว
  const r=await store.pipeline([
    ['HSET',K_HB,id,String(now)],
    ['HGETALL',K_PLAYERS],['HGETALL',K_HB],['GET',K_STATE],['HGETALL',K_VOTES]
  ]);
  const pRaw=store.toObj(r[1]), hb=store.toObj(r[2]);
  let st=Object.assign({},DEFAULT_STATE,parse(r[3],{}));
  const vRaw=store.toObj(r[4]);
  const players={}; Object.keys(pRaw).forEach(k=>{const p=parse(pRaw[k],null);if(p&&p.name)players[k]=p;});
  const votes={}; Object.keys(vRaw).forEach(k=>{const v=parse(vRaw[k],null);if(v)votes[k]=v;});
  const writes=[];
  let notice='';
  const alive=pid=>!!hb[pid]&&(now-Number(hb[pid]))<ALIVE_MS;
  hb[id]=String(now);
  const aliveIds=()=>Object.keys(players).filter(alive);
  const setState=patch=>{st=Object.assign({},st,patch);writes.push(['SET',K_STATE,JSON.stringify(st)]);};
  const isHost=()=>st.hostId===id&&!!players[id];

  // เข้าห้อง
  if(action==='join'){
    const name=String(b.name||'').trim().slice(0,16);
    if(!name)notice='ใส่ชื่อก่อนนะ';
    else if(!players[id]&&aliveIds().filter(x=>x!==id).length>=MAX_PLAYERS)notice='ห้องเต็มแล้ว (สูงสุด 6 คน)';
    else{
      const rec={name,at:(players[id]&&players[id].at)||now};
      players[id]=rec;
      writes.push(['HSET',K_PLAYERS,id,JSON.stringify(rec)]);
    }
  }

  // เลือกโฮสต์ใหม่ถ้าโฮสต์เดิมหายไป: คนที่ยังอยู่ที่ id น้อยสุด
  if(!st.hostId||!alive(st.hostId)||!players[st.hostId]){
    const c=aliveIds().sort();
    if(c.length&&st.hostId!==c[0])setState({hostId:c[0]});
  }

  // เก็บกวาดผู้เล่นที่หายไปนานแล้ว
  Object.keys(hb).forEach(k=>{
    if(now-Number(hb[k])>PRUNE_MS){
      writes.push(['HDEL',K_HB,k]);
      if(players[k]){delete players[k];writes.push(['HDEL',K_PLAYERS,k]);}
    }
  });

  const me=players[id];
  const nAlive=aliveIds().length;
  const needHost=()=>{if(!isHost()){notice='เฉพาะโฮสต์ 👑 เท่านั้น';return false;}return true;};

  if(me){
    if(action==='toggle_drink'){if(needHost())setState({drink:!st.drink});}
    else if(action==='to_lobby'){if(needHost())setState({mode:'lobby'});}
    else if(action==='to_pick'){if(needHost())setState({mode:'pick'});}
    else if(action==='start_most'){
      if(needHost()){
        if(nAlive<MIN_PLAYERS)notice='ต้องมีอย่างน้อย 2 คนถึงจะเริ่มได้';
        else{
          let used=(st.usedQ||[]).slice();
          let pool=QS.map((_,i)=>i).filter(i=>used.indexOf(i)<0);
          if(!pool.length){pool=QS.map((_,i)=>i);used=[];}
          const qi=pool[Math.floor(Math.random()*pool.length)];
          used.push(qi);
          setState({mode:'most',phase:'vote',seq:(st.seq||0)+1,q:QS[qi],voters:aliveIds(),usedQ:used,
            tally:{},losers:[],dare:'',sips:1,salt:Math.floor(Math.random()*2147483647)});
        }
      }
    }
    else if(action==='reveal_most'){if(needHost())reveal();}
    else if(action==='start_who'){
      if(needHost()){
        if(nAlive<MIN_PLAYERS)notice='ต้องมีอย่างน้อย 2 คนถึงจะเริ่มได้';
        else{
          const cat=CATS.find(c=>c.id===b.cat)||CATS[Math.floor(Math.random()*CATS.length)];
          const order=shuffle(cat.items.map((_,i)=>i),Math.random);
          const assign={};
          aliveIds().forEach((pid,i)=>{assign[pid]=order[i];});
          setState({mode:'who',cat:cat.id,assign,seq:(st.seq||0)+1});
        }
      }
    }
    else if(action==='vote'){
      if(st.mode==='most'&&st.phase==='vote'&&(st.voters||[]).indexOf(id)>=0&&(st.voters||[]).indexOf(b.target)>=0&&players[b.target]){
        votes[id]={seq:st.seq,target:b.target};
        writes.push(['HSET',K_VOTES,id,JSON.stringify(votes[id])]);
      }
    }
  }

  function reveal(){
    if(st.mode!=='most'||st.phase!=='vote')return;
    const tally={};
    Object.keys(votes).forEach(vid=>{
      const v=votes[vid];
      if(v.seq===st.seq&&(st.voters||[]).indexOf(vid)>=0&&players[v.target])tally[v.target]=(tally[v.target]||0)+1;
    });
    const vals=Object.keys(tally).map(k=>tally[k]);
    const max=vals.length?Math.max.apply(null,vals):0;
    const losers=max>0?Object.keys(tally).filter(k=>tally[k]===max).sort():[];
    const rr=rng(st.salt||st.seq);
    setState({phase:'result',tally,losers,dare:DARES[Math.floor(rr()*DARES.length)],sips:1+Math.floor(rr()*3)});
  }
  // เฉลยอัตโนมัติเมื่อทุกคนที่ยังอยู่โหวตครบ
  if(st.mode==='most'&&st.phase==='vote'){
    const waiting=(st.voters||[]).filter(pid=>alive(pid)&&!(votes[pid]&&votes[pid].seq===st.seq));
    if(waiting.length===0)reveal();
  }

  if(writes.length)await store.pipeline(writes);

  // ---------- สร้างข้อมูลส่งกลับ ----------
  const plist=Object.keys(players).map(k=>({id:k,name:players[k].name,at:players[k].at||0,alive:alive(k),host:k===st.hostId}))
    .sort((a,b2)=>a.at-b2.at||(a.id<b2.id?-1:1));
  const out={
    ok:true,storage:store.kind,me:id,joined:!!me,notice,
    players:plist,hostId:st.hostId,
    cats:CATS.map(c=>({id:c.id,name:c.name,emo:c.emo,c:c.c})),
    state:{mode:st.mode,phase:st.phase,seq:st.seq,drink:!!st.drink,q:st.q,voters:st.voters||[],sips:st.sips,dare:undefined,
      tally:undefined,losers:undefined,cat:st.cat}
  };
  if(st.mode==='most'){
    const voters=st.voters||[];
    out.state.votedCount=voters.filter(pid=>votes[pid]&&votes[pid].seq===st.seq).length;
    out.state.myVote=(votes[id]&&votes[id].seq===st.seq)?votes[id].target:null;
    if(st.phase==='result'){out.state.tally=st.tally||{};out.state.losers=st.losers||[];out.state.dare=st.dare;}
  }
  if(st.mode==='who'){
    const cat=CATS.find(c=>c.id===st.cat)||CATS[0];
    const assign=st.assign||{};
    out.state.inRound=assign[id]!==undefined;
    out.state.cards={};
    Object.keys(assign).forEach(pid=>{if(pid!==id&&players[pid])out.state.cards[pid]=cat.items[assign[pid]];});
    if(b.peek&&out.state.inRound)out.state.myCard=cat.items[assign[id]];
  }
  return out;
}

module.exports=async function(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST'){res.statusCode=405;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({error:'POST only'}));return;}
  let body=req.body;
  if(typeof body==='string'){try{body=JSON.parse(body);}catch(e){body={};}}
  let out,code=200;
  try{out=await handle(body||{});}
  catch(e){code=500;out={error:String(e&&e.message||e)};}
  res.statusCode=code;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(out));
};
module.exports.handle=handle;
