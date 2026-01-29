const user={
    username:"shivam",
    price:999,
    welcomeMesssage:function(){
        console.log(`${this.username},welcome to website`);
        console.log(this);
        

    }

}

// user.welcomeMesssage()
// user.username="prakash"
// user.welcomeMesssage()

// console.log(this);

// function chai(){
//     let username="shivam"
//     console.log(this.username);
    
// }

// chai()




// const chai=function(){
//     let userName="shivam"
//     console.log(this.userName);
    
// }




const chai= () => {
    let userName="shivam"
    console.log(this);
    
}

// chai()






const addTwo=(number1,number2)=>{
    return number1+number2    

}
console.log(addTwo(3,4));


// other way to declare

const AddTwo=(num1,num2)=> ( num1+num2 )


console.log(AddTwo(3,4));








