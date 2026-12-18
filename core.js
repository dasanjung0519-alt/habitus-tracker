(function(root){
const dateKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const shift=(key,offset)=>{const d=new Date(key+'T12:00:00');d.setDate(d.getDate()+offset);return dateKey(d)};
const blank=()=>({version:1,habits:[],logs:{}});
const active=(h,date)=>h.created<=date&&(!h.archived||h.archived>date);
function daily(s,date){const habits=s.habits.filter(h=>active(h,date));const done=habits.filter(h=>(s.logs[date]||[]).includes(h.id)).length;return {habits,done,total:habits.length,pct:habits.length?Math.round(done/habits.length*100):0}}
function week(s,date){return Array.from({length:7},(_,i)=>{let key=shift(date,i-6);return {key,...daily(s,key)}})}
function streak(s,date){let count=0;let key=date;if(!daily(s,key).total||daily(s,key).done!==daily(s,key).total)key=shift(key,-1);while(count<36600){let d=daily(s,key);if(!d.total||d.done!==d.total)break;count++;key=shift(key,-1)}return count}
function toggle(s,date,id){if(!s.habits.some(h=>h.id===id&&active(h,date)))return;const list=s.logs[date]||[];s.logs[date]=list.includes(id)?list.filter(x=>x!==id):[...list,id]}
const validDate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&dateKey(new Date(x+'T12:00:00'))===x;
function validate(s){if(!s||s.version!==1||!Array.isArray(s.habits)||!s.logs||Array.isArray(s.logs)||typeof s.logs!=='object')throw Error('Invalid backup format');let ids=new Set();for(let h of s.habits){if(!h||typeof h.id!=='string'||!h.id||ids.has(h.id)||typeof h.name!=='string'||!h.name.trim()||h.name.length>70||typeof h.category!=='string'||typeof h.note!=='string'||!validDate(h.created)||(h.archived!=null&&(!validDate(h.archived)||h.archived<h.created)))throw Error('Invalid habit');ids.add(h.id)}for(let [key,values] of Object.entries(s.logs)){if(!validDate(key)||!Array.isArray(values)||values.some(id=>!ids.has(id)))throw Error('Invalid log')}return s}
const api={dateKey,shift,blank,active,daily,week,streak,toggle,validate};if(typeof module!=='undefined')module.exports=api;else root.Habitus=api;
})(globalThis);
