const user1 ={
    username:"shivam",
    loginCount: 8,
    signedIn:true,

    getUserDetails: function(){
      //  console.log("got user detail from database");
        //  console.log(`username:${this.username}`);
        console.log(this);
        
    }

}
// console.log(user.username);
// console.log(user.getUserDetails);
// console.log(this);

function user(username,loginCount,isloggedIn){
    this.username=username;
    this.loginCount=loginCount;
    this.isloggedIn=isloggedIn

    return this
}
const userOne=new user("shivam",8,true)
const userTwo=new user("prakash",9,false)  // agar idhar new keyword ka use nhi kiya to value two ka overwrite ho jata hai 2 ka value 1 mai aata hai 
console.log(userOne);
console.log(userTwo);










