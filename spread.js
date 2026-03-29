const max=Math.max(2,75,7,485,4)
console.log(max)

const numbers=[2,75,18,78,7,45,4]
//const max2=Math.max(numbers)
const max2=Math.max(...numbers)
//console.log(...numbers)
const params=[45,12,4,7,8,45]
function sum(x,y,j){
    return x+y+j
}
const Sum=sum(...params)
console.log(Sum)

// const array1=[12,45,78]
// const array2=array1
// array2.push(4)
// console.log(array1)
// console.log(array2)

const array1=[12,45,78]
const array2=[11,...array1,45,78,25]
console.log(array1)
console.log(array2)

const person={name:'Alice', age:30}
const person2={...person,designation:'developer'}
person.salary=36000
console.log(person)
console.log(person2)