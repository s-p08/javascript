const userEmail=[]

if (userEmail) {
     console.log("got user email");
    
} else {
     console.log("dont have user email");
    
}


//    THESE VALUE CONSIDER TO BE FALSY VALUE IN JS 


//     false , 0 , -0 , BigInt 0n , "" , null , undefined ,NaN




//   TRUTHY VALUE    

// "0" , 'false' , " " , [] , {} , function(){}   



//  

const EmptyObj={}
if (Object.keys(EmptyObj).length===0) {
    console.log("object is empty");
    
}

//    Nullish Coalescing Operator (???): null Underfined


let val1;
// val1=5 ?? 10
// val1=null ?? 10
// val1=undefined ?? 15
val1 = null??10 ?? 20

console.log(val1);


// Terniary Operator

// condition ? true : false

const iceTeaPrice=100
iceTeaPrice<=80 ? console.log("lesss than 80") : console.log("more than 80")