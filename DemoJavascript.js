const user ={
    name: "John",
    role: "SDET"
}

console.log("name" in user)
console.log("toString" in user)

console.log(Object.hasOwn(user, "name"))
console.log(Object.hasOwn(user, "toString"))