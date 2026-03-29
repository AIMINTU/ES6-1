
/**
 * default value: string= ' '
 * add==>0
 * multyply==>1
 * array===>[]
 * object==>{}
 * boolean==> true false
 */



function add(num1,num2){
    const total=num1+num2
    console.log(num1 ,num2,total)
}

add(10)
//NaN=not a number 



function add2(num1,num2=0){
    const total=num1+num2
    console.log(num1 ,num2,total)
}
add2(10)

function Name( first, last=' '){
    const fullName=first+' '+last
    console.log('Full name:',fullName)

}
//Name('John', 'Dunky')
Name('John')
function multiply(num1, num2){
    const result=num1*num2
    console.log(result)

}
multiply(10,20)