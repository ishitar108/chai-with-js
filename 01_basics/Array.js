let arr =[1,2,3,4]

console.log(typeof arr);
arr.push(5)
arr.push(7)
arr.pop()
console.log(arr);

arr.unshift(9)
arr.shift()

console.log(arr);

const myarr = new Array(1,2,3)
console.log(myarr.includes(2));
console.log(myarr.indexOf(8));

const newarr = myarr.join()
console.log(myarr);
console.log(newarr);
console.log(typeof newarr);

//Slice & Splice

const mslice = arr.slice(1,3)
console.log("A ",arr)
console.log(mslice);

const msplice =arr.splice(0,2)
console.log("B ",arr);
console.log(msplice);

/*const horror=['heriditary','conjuring','veronica']
const zombie=['colony','Alive','Train to Busan']
horror.push(zombie)

console.log(horror[3][1]);
const horror=['heriditary','conjuring','veronica']
const zombie=['colony','Alive','Train to Busan']
const movie=horror.concat(zombie)
console.log(movie);*/

const horror=['heriditary','conjuring','veronica']
const zombie=['colony','Alive','Train to Busan']

const allnewmovie =[...horror,...zombie]
console.log(allnewmovie);

const another_arr=[1,2,3,[4,5,[6,7,8]],[9,10],[11,12]]

console.log(another_arr.flat(Infinity));

console.log(Array.from({name:"hitesh"}));














