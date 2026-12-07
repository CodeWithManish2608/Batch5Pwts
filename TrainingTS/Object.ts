
const user = {
    userName: 'John',
    age: 30,
    isloggedIn: true
}

//console.log(user.userName)


/*withoutDestructuring
const numbers = [10,20,30]

const a = numbers[0]
const b = numbers[1]
const c = numbers[2]

console.log(a, b, c)*/

// with destructuring
const numbers = [10,20,30]

const[a, b, c] =numbers;

console.log(a)


const student = {
    Pname: 'manish',
    age: 30,
    city: "Pune"
}

const {Pname, age, city} = student

console.log(Pname)
console.log(age)
console.log(city)




export{}