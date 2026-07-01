/*const user = {
    username:"ishita",
    price:300,
    welcomemsg: function(){
        console.log(`${this.username}, welcome to this website`)
        console.log(this);
        
    }
}

user.welcomemsg()
user.username ="ravi"
user.welcomemsg()

 const addtwo = (num1,num2)=>{
    return num1+num2
}
// Arrow function console.log(addtwo(3,4));
//implicity function
const addtw =(num1,num2)=> (num1+num2)
//console.log(addtwo(4,5));*/
/**********************Immediately invoked function expression (IIFE)*/

(function chai(){
    console.log("hello");
})()
// global scope ke pollution se kai baar dikkat hoti hai variables ki consufusion na ho uske liye iife ka use kiya
