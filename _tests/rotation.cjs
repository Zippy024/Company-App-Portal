const assert = require('node:assert/strict');
const vm = require('node:vm');
let day, stored, locked=false;
const api=vm.createContext({
  LockService:{getScriptLock:()=>({waitLock(){assert(!locked);locked=true},releaseLock(){locked=false}})},
  PropertiesService:{getScriptProperties:()=>({getProperty:()=>stored,setProperty:(k,v)=>{assert(locked);stored=v}})},
  Utilities:{formatDate:(_,zone)=>{assert.equal(zone,'Asia/Yangon');return day}},
  ContentService:{MimeType:{},createTextOutput:s=>({setMimeType:()=>JSON.parse(s)})}
});
vm.runInContext(require('fs').readFileSync('Code.gs','utf8'),api);
for(const [date,set] of [['01',1],['06',2],['08',3],['30',1]]){
  day='2026-12-'+date;
  const before=stored;
  assert.equal(api.doGet().set,set);
  assert.equal(stored,before);
  for(let i=0;i<50;i++) assert.equal(api.doPost({postData:{contents:'kanji-open'}}).set,set);
}
assert.equal(api.doGet().history.length,4);
