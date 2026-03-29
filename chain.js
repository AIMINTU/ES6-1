const employee={name:'John dew', 
    1:'desk one',
    salary:3000,
    'home-address':'Newyork',
    familly:{
        father:'Richard dew',
        // mother:{
        //     name:"Loli dew",
        //     age:55,

        // }
    },
    position:' software engineer'
}
const value=employee.name
console.log(employee.name)
console.log(employee.familly)
//console.log(employee.familly.mother.name)
console.log(employee.familly?.mother?.age)
