'use strict';
const assert=require('assert');
const store=require('../lib/store');
const {handle}=require('../api/game');
const {CATS}=require('../lib/content');
const ids=['aaaaaa01','bbbbbb02','cccccc03','dddddd04','eeeeee05','ffffff06','gggggg07'];
const call=(i,action,extra)=>handle(Object.assign({id:ids[i],action},extra||{}));
(async()=>{
  assert.strictEqual(store.kind,'memory');
  // ผู้เล่น 1 คน: เริ่มเกมไม่ได้
  let v=await call(0,'join',{name:'A'});
  assert(v.joined&&v.hostId===ids[0]);
  v=await call(0,'start_most');
  assert.strictEqual(v.state.mode,'lobby');assert(v.notice.includes('2'));
  // 2 คน: เริ่มได้
  v=await call(1,'join',{name:'B'});
  assert.strictEqual(v.hostId,ids[0]);
  v=await call(1,'start_most');assert(v.notice.includes('โฮสต์'));assert.strictEqual(v.state.mode,'lobby');
  v=await call(0,'start_most');
  assert.strictEqual(v.state.mode,'most');assert.strictEqual(v.state.phase,'vote');assert.strictEqual(v.state.voters.length,2);
  // โหวตลับ: ยังไม่เห็นผลคนอื่น
  v=await call(0,'vote',{target:ids[1]});
  assert.strictEqual(v.state.phase,'vote');assert.strictEqual(v.state.votedCount,1);assert.strictEqual(v.state.tally,undefined);
  v=await call(1,'vote',{target:ids[0]});
  assert.strictEqual(v.state.phase,'result');            // ครบแล้วเฉลยเอง
  assert.strictEqual(v.state.losers.length,2);           // เสมอ 1-1
  assert(v.state.dare);
  const dare=v.state.dare;
  v=await call(0,'poll');assert.strictEqual(v.state.dare,dare); // ไม่สุ่มใหม่
  // โหมดวงเหล้า
  v=await call(0,'toggle_drink');assert.strictEqual(v.state.drink,true);
  // ฉันคือใคร 2 คน
  v=await call(0,'to_pick');assert.strictEqual(v.state.mode,'pick');
  v=await call(0,'start_who',{cat:'hp'});
  assert.strictEqual(v.state.mode,'who');assert(v.state.inRound);
  assert.strictEqual(Object.keys(v.state.cards).length,1);assert.strictEqual(v.state.myCard,undefined);
  const other=v.state.cards[ids[1]];
  v=await call(1,'poll',{peek:true});
  assert(v.state.myCard);
  assert.strictEqual(v.state.myCard[0],other[0]);                   // การ์ดที่ B เห็นของตัวเอง = ที่ A เห็นของ B
  assert.notStrictEqual(v.state.cards[ids[0]][0],other[0]);         // ของ A ต้องไม่ซ้ำของ B
  // 6 คน + คนที่ 7 เข้าไม่ได้ + การ์ดไม่ซ้ำ
  for(let i=2;i<6;i++){v=await call(i,'join',{name:'P'+i});assert(v.joined);}
  v=await call(6,'join',{name:'G'});assert(!v.joined);assert(v.notice.includes('เต็ม'));
  v=await call(0,'start_who',{cat:'disney'});
  const names=new Set();
  for(let i=0;i<6;i++){const w=await call(i,'poll',{peek:true});names.add(w.state.myCard[0]);}
  assert.strictEqual(names.size,6);
  // โหวตหลายคน ตัดสินผู้แพ้
  await call(0,'to_lobby');
  v=await call(0,'start_most');assert.strictEqual(v.state.voters.length,6);
  for(let i=0;i<6;i++)v=await call(i,'vote',{target:i===2?ids[3]:ids[2]});
  v=await call(0,'poll');
  assert.strictEqual(v.state.phase,'result');assert.deepStrictEqual(v.state.losers,[ids[2]]);
  // ส่งเสียงเฉพาะโฮสต์: ผู้เล่นทั่วไปสั่ง to_lobby ไม่ได้
  v=await call(3,'to_lobby');assert.strictEqual(v.state.mode,'most');
  // ผู้เล่นใหม่ที่เข้ามาช้า รอข้อถัดไป (ไม่อยู่ใน voters)
  console.log('ALL PASS');
})().catch(e=>{console.error('FAIL',e);process.exit(1);});
