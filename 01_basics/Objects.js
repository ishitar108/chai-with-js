//object declared in two ways literals & constructor
//Singleton

const mysym = Symbol('sym')
const Jsuser = {
    name:'ishi',
    age:20,
    "surname":"rathore",
    [mysym]:"alpha", //** */
    city:"kanpur",
    email:"rathoreish",
    iseloggedin:false,
    lastlogindays: ['Monday','Saturday']
}

console.log(Jsuser.city);
console.log(Jsuser["city"]);
//console.log(Jsuser["surname"])
//console.log(Jsuser.surname) **
//console.log(typeof Jsuser[mysym]);
// Object.freeze(Jsuser)
Jsuser.email='ishi.ra'
console.log(Jsuser);

Jsuser.greeting =function() {
    console.log(`Hello i am ${this.name}`);
    
}

console.log(Jsuser.greeting());

//Constructor
const tinderuser = new Object() //Singelton
tinderuser.name = 'ishhita'
tinderuser.likes = 6

console.log(tinderuser);
console.log(tinderuser.hasOwnProperty('likes'));


const ob1={1:'ishita',2:'ravi',3:'rishi'}
const ob2={4:'ritu',5:'jhanak',6:'seven'}
//const ob3={ob1,ob2}
//const ob3=Object.assign({},ob1,ob2)
//const ob3=Object.assign(ob1,ob2)
//console.log(ob1);
//console.log(ob3==ob1);

const ob3={...ob1,...ob2}
console.log(ob3);

//De-structuring

const course = {
    crname:"js-with-hindi",
    price:999
}
const {crname:name} = course
console.log(name);

[
    {},
    {},
    {}

]






