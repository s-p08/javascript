// Singleton

// Object Literals

const mysym=Symbol("key1")

const jsUser={
    name:"shivam",
    "full name" : "shivam prakash",
    [mysym]:"mykey1",
    age: 19,
    location: "kurukshetra",
    email:"sps@google.com",
    isLoggedIn:false,
    LastLoginDaya:["Monday","saturday"]
}
// console.log(jsUser.email)
// console.log(jsUser["email"])
// console.log(jsUser["full name"]);
// console.log(jsUser[mysym]);


jsUser.email="sps1@gmail.com"
// Object.freeze(jsUser)
jsUser.email="sps@yahoo.com"
//console.log(jsUser);

jsUser.greeting=function(){
    console.log("hello js user");
}
jsUser.greetingTwo=function(){
    console.log(`Hello jd user,${this.name}`);
}
console.log(jsUser.greetingTwo());

console.log(jsUser.greeting());

