function addtwonum(num1,num2){
    let result=num1+num2;
    return result;
}

const result =addtwonum(5,5)
console.log("Result:",result);

function loggedinuser(username = "ravi"){
    return `${username} just logged in`
}

console.log(loggedinuser("ishita"));
console.log(loggedinuser()); //** 

//when we dont know the number of args

function getnum(...num){
    return num;
}
console.log(getnum(1,2,3,4,5));

const user={
    id:"rathoreishita751",
    followers:455
}
function prinuser(anyobject){
    console.log(`the user id is ${anyobject.id} & followers are ${anyobject.followers}`)
}
prinuser(user)
