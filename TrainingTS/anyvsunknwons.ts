
//any -> any will not check type

// let personName : any = 'Ross'
// let age: any = 50
// console.log(`hi this is ${personName} my age is ${age}`)


let personName : unknown = 'Manish'

if(typeof personName === 'string')
{
    console.log('correct')
}

