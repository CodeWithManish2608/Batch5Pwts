//What is callback function in TypeScript?
//suppose there is function A and function B, now if function B uses function A as an argument and calls it inside its body, then function A is called a callback function.

function A(name: string)
{
    console.log("Welcome to TS/JS " +name)

}

function B(x: () => void)
{
    console.log("No item there " )

    x()
}

B(()=> A('John'))