

let foodReady = false

let foodOrder = new Promise<string>((resolve, reject)=>{

    if(foodReady)
    {
        resolve('food delivered')
    }
    else
    {
        reject('order cancelled')
    }
})

foodOrder
    .then((msg)=> console.log(msg))
    .catch((err)=> console.log(err))