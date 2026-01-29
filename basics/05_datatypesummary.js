// PRIMITIVE DATA TYPE 
// 7 CATEGORIES
// 7 TYPE : string , Number,Boolean,null,undefined,Symbol,BigInt

const score = 100
const scoreValue=100.3
const isLoggedIn=false
const outsideTemp=null
let userEmail;
const id =Symbol('123')
const anotherId=Symbol('123')
console.log(id===anotherId);

const bigNumber=3456464536253656n


//REFRENCE TYPE(NON PRIMITIVE)
// array,Object,Function
// 
const heros=["shaktiman","doga","naagraj"];
let myObj={
    name:"shivam",
    age:22,
}
const myFunction=function(){
    console.log("hello World");
}
console.log(typeof Symbol);



// TYPE OF OPERATOR RESULTS
// NULL = object
// UNDEFINED = undefined
// BOOLEAN = Bollean
// NUMBER = number
// STRING = string
// 




// +++++++++++++++++++++++++++++++++++++==
// stack(primitive) , heap(non primitive)
let myYoutubeName="hiteshchoudharydotcom"
anotherName="chaiaurcode"
console.log(myYoutubeName);
console.log(anotherName);



let userOne={
    email:"user1@google.com",
    upi:"user@ybl"
}
let userTwo=userOne
userTwo.email="sp@google.com"
console.log(userTwo.email);
console.log(userOne.email);



