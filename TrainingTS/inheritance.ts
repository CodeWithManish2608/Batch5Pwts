class animal {
   
    dog()
    {
        return('barking')
    }
}

class eat extends animal
{
   
    food()
    {
        return('biscuits')
    }
}

const x = new eat()
console.log(x.dog())
console.log(x.food())