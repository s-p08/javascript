  //  const tinderUSer=new Object()   this is singleton obj

const tinderUSer={}     // this is non singleton obj

tinderUSer.id="1223abc"
tinderUSer.name="sammy"

tinderUSer.isLoggedIn=false

// console.log(tinderUSer);

const regularUSer={
    email:"sps@gmail.com",
    fullname:{
        userfullname:{
          firstname:"shivam",
          lastname:"prakash"  
        }
    }
}
console.log(regularUSer.fullname.userfullname);

const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}
const obj4={5:"a",6:"b"}

// const obj3={obj1,obj2}

// const obj3 = Object.assign({},obj1,obj2,obj4)
const obj3={...obj1,...obj2}
//   console.log(obj3);


const user=[
  {
  }
]
console.log(tinderUSer);

console.log(Object.keys(tinderUSer));
console.log(Object.values(tinderUSer));
console.log(Object.entries(tinderUSer));
console.log(tinderUSer.hasOwnProperty('isLoggedIn'));


