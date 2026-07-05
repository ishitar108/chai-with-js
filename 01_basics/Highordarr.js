const arr=[1,3,5,2,8,9]
for(const num of arr){
 //   console.log(num);
}

let map=new Map();
map.set('1','ishita');
map.set('2','ravi')
map.set('3','get')

for(const key of map.keys()){
   // console.log(key);
}
let a={
    '1':'ishita',
    '2':'ravi'
}
for(const key in a){
   // console.log(a[key]);
    
}
let b=['js','react','java']
for(const key in b){
  // console.log(b[key]);
    
}

const coding =['java','python','web dev']
coding.forEach(function (val){
    //console.log(val);
    
})

//coding.forEach((val)=>console.log(val))

const mycoding=[
    {
        'langname':'java',
        'langfilename':'.java'
    },
    {
         'langname':'python',
        'langfilename':'.py'
    },
    {
         'langname':'cpp',
        'langfilename':'.c'
    }
]
mycoding.forEach((item)=>{console.log(item.langname);
})