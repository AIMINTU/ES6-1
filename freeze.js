const king={
    name:'Mofasa',age:23, kingdom:'Walls land'
}

//Object.freeze(king)
Object.seal(king)

delete king.age
delete king.kingdom
console.log(king)
king.queen='victory'
king.name='king charles'
console.log(king)
