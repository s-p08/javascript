function calculateCartPrice(val1,val2,...number1) {   // ... Rest operator
    return number1
}
console.log(calculateCartPrice(200,400,500,2000));

const user={
    username:"shivam",
    prices: 199
    }
    function handleObject(anyobject){
        console.log(`username is${anyobject.username} and price is ${anyobject.prices}`)
    }
 // handleObject(user)
 handleObject({
    username:"sam",
    prices:399

 })

 const myNewArray=[200,400,100,600]
 function returnSecondVAlue(getArray){
    return getArray[1]
 }
 console.log(returnSecondVAlue(myNewArray));
 