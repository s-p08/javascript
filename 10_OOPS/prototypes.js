// let myName="shivam"
// let myChannel="chai"
// console.log(myName.trim().length);

// console.log();


let myHeros=["thor","spideman"]

let heroPower={
    thor:"hammer",
    spiderman:"sling",

    getSpiderPower:function(){
        console.log(`spidy power is ${this.spiderman}`);
        
    }
}
Object.prototype.hitesh=function(){
   // console.log(`hitesh is present in all objects`);
}

//heroPower.hitesh()
myHeros.hitesh()



//   INHERITANCE 
const user={
    name:"chai",
    email:"chai@gmail.com"
}

const Teacher={
    makeVideo:true
}
const TeachingSupport={
    isAvailable:false
}
const TASupport={
    makeAssignment:'js assignment',
    fulltime:true,
__proto__ :TeachingSupport
}
Teacher.__proto__=user

// modern syantax
Object.setPrototypeOf(TeachingSupport,Teacher)

let anotherUsername="chaiAurCode"
String.prototype.truelength=function(){
    console.log(`${this}`)
    console.log(`${this.name}`);
    console.log(`true length is :${this.trim().length}`);
    
}
anotherUsername.truelength()

"hitesh".truelength()
"icetea".truelength()