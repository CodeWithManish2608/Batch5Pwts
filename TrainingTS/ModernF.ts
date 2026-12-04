//Type coercion
//console.log(5 + '5') //-> 55

/*
below example for pure string 
console.log(10 + 'hello') -> 10hello
below is substract not type coercion
console.log(20 + 10) -> 30
*/

//Strict ===  No type coercion is happening
// Loose equality == type coercion is done in this comparator

//console.log(5 == '5')  //true 
//a: number
//b : string (new after convert)

//console.log(5 === '15') //false


//map=> it returns new array
/*
const numbers = [1,2,3,4,5]

const results = numbers.map(x => x * 2)

console.log(results) //[ 2, 4, 6, 8, 10 ]
*/

//filter -> 
/*
const num = [10,20,30,40,50]

const res = num.filter(x => x > 25)
console.log(res) //[ 30, 40, 50 ]
*/ 

//find -> it return first matching element
/*const num = [10,20,30,40,50]
const res = num.find(x=> x = 25)
console.log(res)
*/

