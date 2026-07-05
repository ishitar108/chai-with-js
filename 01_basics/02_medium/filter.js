const num=[1,2,3,4,5,6]
const values =num.forEach((item)=>{
   // console.log(item);
   return item;
})
console.log(values); //undefined



const lang=num.filter((num)=> num>4 /*condition*/)
//console.log(lang);
const arr=[10,20,30,40]
const a= arr.map((n)=> n*10).map((s)=>s+1).filter((item)=> item>200)
//console.log(a);

const array1=[1,2,3,4,5,6]
const sumwithinitial=array1.reduce((acc,currval)=>{return acc+currval},0)
console.log(sumwithinitial);



