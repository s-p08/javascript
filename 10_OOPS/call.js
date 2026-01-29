function SetUsername(UserName){
    // complex DB calls
    this.UserName=UserName
   // console.log("called");
    
}
function createUSer(UserName,email,password){
    // this.UserName=UserName
    SetUsername.call(this,UserName)

    this.email=email
    this.password=password

}

const chai=new createUSer("chai","chai@fb.com","123")
console.log(chai);
