//What is callback function in TypeScript?
//suppose there is function A and function B, now if function B uses function A as an argument and calls it inside its body, then function A is called a callback function.

//A
function informMe(name: string)
{
    console.log(name + "Your order has been placed")
}
//B
function OrderFood(callback:(name: string)=> void)
{
    console.log("Ordering food")
    callback('Ross')
}
OrderFood(informMe)



