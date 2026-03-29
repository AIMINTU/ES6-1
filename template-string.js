const firstName = 'kamrunjamman'
const lastName = "Shuvo"

const aboutMe = "jakaria Ahmed"
//batic=``
const aboutMe2 = `
My name is:${firstName}

`
console.log(aboutMe2)
const giveMe = ` 
give me money ${(20 + 20) * 5 + 56 - 52}
`
console.log(giveMe)
const fullName = `
${firstName} ${lastName}
`
console.log(fullName)

function getCardHTML(name,description,price) {
    const div = `
    <div class="card">
        <h2>${name}</h2>
        <p>Price: $ ${price}</p>
        <p>${description}</p>
    </div>

    
    `
    console.log(div)

}
getCardHTML('Iphone12','If you would like to buy secure phone , so buy Iphone', 1200)
