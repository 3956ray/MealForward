import test,{afterEach} from 'node:test';
import assert from 'node:assert/strict';
import {localHours,localTime,pickupSummary} from '../pickup-hours.mjs';
import {setLanguage} from '../locale.mjs';

const at=(time,day='2026-12-29')=>Date.parse(day+'T'+time+'+08:00')/1000;
const saoPaulo='America/Sao_Paulo';
const lunch=[[660,840]],dinner=[[1020,1200]],allDay=[[0,1440]];
const option=(windows,quantity='1')=>({windows,quantity});

afterEach(()=>setLanguage('zh'));

test('São Paulo shows the local day, exact second and 24-hour time for UTC+8 pickup promises',()=>{
  setLanguage('es');
  const opens=at('11:00:00'),canClaim=at('09:00:01');
  assert.match(localTime(canClaim,true,true,saoPaulo),/28.*22:00:01/);
  assert.match(localTime(opens,true,true,saoPaulo),/29.*00:00:00/);
  assert.equal(localHours(lunch,canClaim,saoPaulo),'00:00–03:00');
  assert.equal(localHours(allDay,canClaim,saoPaulo),'Todo el día');
  assert.equal(localHours(lunch,canClaim,'America/Bogota'),'22:00–01:00 (+1)');
});

test('only historical funded hours control eligibility when new menu hours are all day',()=>{
  const meal={windows:allDay,claimable:'3',pickupOptions:[option(dinner,'3')]};
  const blocked=pickupSummary(meal,at('15:00:00'));
  assert.equal(blocked.count,0n);
  assert.equal(blocked.current,false);
  assert.deepEqual(blocked.slots,[]);
  assert.equal(blocked.opening.nextClaimAt,at('15:00:01'));
  assert.equal(blocked.opening.nextPickupAt,at('17:00:00'));
  assert.deepEqual(pickupSummary(meal,blocked.opening.nextClaimAt),{
    count:3n,current:false,slots:[dinner],opening:null
  });
  assert.equal(pickupSummary(meal,at('17:00:00')).current,true);
});

test('the closing second rolls over to tomorrow and a midnight opening is reachable for exactly one second',()=>{
  const meal={pickupOptions:[option([...lunch,...dinner])]};
  assert.equal(pickupSummary(meal,at('19:59:59')).current,true);
  const closed=pickupSummary(meal,at('20:00:00'));
  assert.equal(closed.count,0n);
  assert.equal(closed.opening.nextPickupAt,at('11:00:00','2026-12-30'));
  assert.equal(closed.opening.nextClaimAt,at('09:00:01','2026-12-30'));
  const midnight={pickupOptions:[option([[0,60]])]};
  const boundary=pickupSummary(midnight,at('22:00:00','2026-12-31'));
  assert.equal(boundary.opening.nextPickupAt,at('00:00:00','2027-01-01'));
  assert.equal(boundary.opening.nextClaimAt,at('22:00:01','2026-12-31'));
  assert.equal(pickupSummary(midnight,boundary.opening.nextClaimAt).count,1n);
});

test('sum only reachable versions exactly, include future slots, and show the earliest opening when all are blocked',()=>{
  const early=[[780,840]],late=[[1080,1200]];
  const meal={pickupOptions:[option(late,'4'),option(early,'2'),option(lunch,'9007199254740993'),option(dinner,'5')]};
  const noon=pickupSummary(meal,at('12:00:00'));
  assert.equal(noon.count,9007199254740995n);
  assert.equal(noon.current,true);
  assert.deepEqual(noon.slots,[early,lunch]);
  assert.equal(noon.opening,null);
  const afternoon=pickupSummary(meal,at('14:00:00'));
  assert.equal(afternoon.count,0n);
  assert.equal(afternoon.opening.nextClaimAt,at('15:00:01'));
  assert.equal(afternoon.opening.nextPickupAt,at('17:00:00'));
});

test('legacy availability falls back to the listed hours only when pickup options are absent',()=>{
  const legacy={windows:lunch,claimable:'2'},now=at('12:00:00');
  assert.equal(pickupSummary(legacy,now).count,2n);
  for(const pickupOptions of [[],[option(dinner,'0')],[option(lunch,'invalid')]]){
    assert.deepEqual(pickupSummary({...legacy,pickupOptions},now),{count:0n,current:false,slots:[],opening:null});
  }
});
