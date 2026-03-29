const employee={name:'John dew', 
    1:'desk one',
    salary:3000,
    'home-address':'Newyork',
    position:' software engineer'
}
//console.log(employee.name)
//console.log(employee.1)
//console.log(employee.home-address)
//braket notation
console.log(employee.name)
console.log(employee[1])//braket notation
const salary=employee.salary//dot notation
console.log(salary)
const money=employee['salary']//==>braket notation
console.log(money)
const key='position'
console.log(employee[key])
