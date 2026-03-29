

//for of loop chalai array opore

const numbers=[12,7,8,98,57]
for(const number of numbers){
    console.log(number)
}


const employee={name:'John dew', 
    1:'desk one',
    salary:3000,
    'home-address':'Newyork',
    position:' software engineer'
}

// object a loop chalanor janno for in use korte hoy:
for(const key in employee){
    console.log(key)
    const value=employee[key]
    console.log(value,key)
    console.log(key,value)
}