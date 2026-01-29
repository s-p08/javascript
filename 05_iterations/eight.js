const myNums=[1,2,3]

// const myTotal=myNums.reduce(function(accumulator,currentvalue){
//     console.log(`accumulator:${accumulator} and current :${currentvalue}`);
//     return accumulator+currentvalue
// },0)

const myTotal=myNums.reduce((acc,curr)=>acc+curr,0)

console.log(myTotal);


const shoppingCart=[
    {
    itemName:"js course",
    price:2999
},
{
    itemName:"py course",
    price:999
},
 {
 itemName:"app devlopment course",
    price:1999
},
{
    itemName:"data science course",
    price : 6999
},
]
const priceToPay=shoppingCart.reduce((acc,item)=>acc+item.price,0)

console.log(priceToPay);
