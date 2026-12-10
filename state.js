export const KEY='learning-village-world-prototype-v1';
const defaults=()=>({coins:0,owned:[],planted:null,watered:null,lessonDone:false,lessonDay:null,profile:null,fedDay:null,harvested:0,eggDay:null,sound:true});
export function load(){try{let x=JSON.parse(localStorage.getItem(KEY)||'null');return x?{...defaults(),...x}:defaults()}catch{return defaults()}}
export function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}}
export const catalog={seeds:{name:'Flower seeds',price:3,description:'Plant a little flower garden and watch it grow.'},hens:{name:'Hens',price:6,description:'Care for three hens, gather eggs, and practice counting.'}};
export function purchase(s,id){let p=catalog[id];if(!p||s.owned.includes(id)||s.coins<p.price)return false;s.coins-=p.price;s.owned.push(id);save(s);return true}
export const GROWTH_MS=86400000;
export function growth(s,now=Date.now()){if(s.planted===null)return 0;let age=Math.max(0,now-s.planted);return age>=GROWTH_MS*6?4:age>=GROWTH_MS*3?3:age>=GROWTH_MS?2:1}
export function completeLesson(s){let today=new Date().toDateString();if(s.lessonDay===today)return false;s.lessonDay=today;s.lessonDone=true;s.coins+=2;save(s);return true}
