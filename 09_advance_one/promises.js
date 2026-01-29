const promisesOne=new Promise(function(resolve,reject){
    // do an async task 
    // db calls 
    // cryptography releated
    setTimeout(function(){
        console.log('async task is complete');  
        resolve();
    },1000)
})
promisesOne.then(function(){
    console.log("promise consumed");
    
})


new Promise(function(resolve,reject){
setTimeout(function(){
    console.log("Async task2");
    resolve()
},1000)
}).then(function(){
    console.log("async 2 resolved");
    
})


const Promisethree=new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"shivam",email:"shivam@gmail.com"})
    },1000)
})
Promisethree.then(function(user){
console.log(user);

})




const promiseFour = new Promise(function(resolve,reject){
setTimeout(function(){
    let error=false
    if (!error) {
        resolve({username:"shivam",password:"123"})
    } else{
        reject('ERROR : something went wrong')
    }
},1000)
})
const username=promiseFour.then((user)=>{
    console.log(user);
    return user.username
    
})
.then((username)=>{
    console.log(username);
    
})
.catch(function(error){
    console.log(error);
    
})
.finally(()=>console.log("the promise is resolved or rejected"))



const promiseFive = new Promise (function(resolve,reject){
    setTimeout(function(){
        let error=true
        if (!error) {
            resolve({username:"Javascrpt", password:"123"})
        } else{
            reject('ERROR: JS WENT WRONG ')
        }
    },1000)
});

async function consumepromiseFive(){
    try{
        const response =await promiseFive
    console.log(response);
    } catch (error){
        console.log(error);
        
    }
    
}
consumepromiseFive()







// async function getAllUser(){
//  try{
//       const response= await fetch('https://jsonplaceholder.typicode.com/user')
// const data =await response.json()
// console.log(data);
//  } catch(error){
//     console.log("E:",error)
//  }

// }
// getAllUser();


fetch('https://api.github.com/users/shivamprakash')
.then((response)=>{
    return response.json()
})
.then((data)=>{
console.log(data);

})
.catch((error)=>console.log(error))


console.log();
