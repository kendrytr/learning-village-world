// Persistent shared world state. No accounts or remote storage.
export const ITEMS={apples:{label:'Apples',single:'apple',art:'apple'},eggs:{label:'Eggs',single:'egg',art:'egg'},leaves:{label:'Leaves',single:'leaf',art:'leaf'},flowers:{label:'Flowers',single:'flower',art:'flower'},sauce:{label:'Applesauce',single:'bowl of applesauce',art:'sauce'}};
export const TREASURES={leaf:{label:'Leaf picture',art:'leaf',cost:{leaves:2}},bouquet:{label:'Flower vase',art:'flower',cost:{flowers:1}},recipe:{label:'Applesauce recipe',art:'recipe',cost:{}},egg:{label:'Hen painting',art:'egg',cost:{eggs:3}}};
export function village(s){s.village??={};let v=s.village;v.bag??={};v.treasures??=[];v.display??=[];v.visits??={};v.gifts??={};return v}
export function addItem(s,id,n=1){if(!ITEMS[id]||!Number.isInteger(n)||n<=0)return false;let v=village(s);v.bag[id]=(v.bag[id]||0)+n;return true}
export function unlock(s,id){let v=village(s);if(!TREASURES[id]||v.treasures.includes(id))return false;v.treasures.push(id);if(v.display.length<3)v.display.push(id);return true}
export function craft(s,id){let v=village(s),t=TREASURES[id];if(!t||id==='recipe'||v.treasures.includes(id)||!Object.entries(t.cost).every(([k,n])=>(v.bag[k]||0)>=n))return false;for(let [k,n] of Object.entries(t.cost))v.bag[k]-=n;return unlock(s,id)}
export function toggleDisplay(s,id){let v=village(s);if(!v.treasures.includes(id))return false;if(v.display.includes(id)){v.display=v.display.filter(k=>k!==id);return true}if(v.display.length>=3)return false;v.display.push(id);return true}
export function gift(s,id,day){let v=village(s);if(v.gifts[day]||!['apples','eggs','sauce'].includes(id)||(v.bag[id]||0)<1)return false;v.bag[id]--;v.gifts[day]=id;return true}
