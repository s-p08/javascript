class User {
    constructor(username){
        this.username=username;
    }

    logMe(){
        console.log(`username: ${this.username}`);
        
    }

    static createId(){
        return `123`;
    }
}

const shivam = new User("shivam");

// console.log(shivam.createId())


class Teacher extends User{
    constructor(username,email){
        super(username);
        this.email=email;
    }
}
const iphone = new Teacher("iphone","i@onkeydown.com");
console.log(Teacher.createId());
