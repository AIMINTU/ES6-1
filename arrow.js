console.log(add(10,20))
// function declaration
function add(num1, num2){
    return num1+num2
}
//console.log(add2(40,24))
//fuction expression
const add2= function(num1,num2){
    return num1+num2;
} 
// console.log(add2(40,24))

//arrow function
const add3=(num1,num2)=> num1+num2;
console.log(add3(41,14))

const multiply=(a,b)=>a*b;
console.log(multiply(10,78))
const tenTimes=x=>x*10;
const tenTimes1=(x)=>x*10;
const getPi=()=>3.1416
const addAll=(a,v,b,c,d,e)=>a+v+b+c+d+e;
const doMath=(x,y)=>{
    const sum=x+y
    const diff=x-y
    const result=sum*diff
    return result;
}
const isFirsteven= num=>num%2===0;
const divider=(p,q)=>p/q;
console.log(divider(10,5))
const isSub=(a,b)=>a-b;
const sub=isSub(10,8)
console.log(sub)

document.getElementById('btn').addEventListener('click',()=>{

})
document.getElementById('btn').addEventListener('click',(event)=>{
    
})