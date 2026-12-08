
class CoffeeMachine{

    makeCoffee()
    {
        this.boilWater()
        this.addCoffee()
        console.log('coffee is ready')
    }

   private boilWater()
    {
        console.log('boiling water')

    }
   private addCoffee()
    {
        console.log('adding coffee')
    }

}

const x = new  CoffeeMachine()
x.makeCoffee()