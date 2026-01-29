const name="shivam"
const basketCount=10


//  console.log(name+basketCount+"value"); old fashion of doing this
console.log(`hello my name is ${name} and my basket count is ${10}`);

const gameName = new String('shivam1') // another way of  declaring string
console.log(typeof gameName);
console.log(gameName[0]);
console.log(gameName.__proto__);


console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('i'));


const newString=gameName.substring(0,3)
console.log(newString);



const anotherString=gameName.slice(-5,3)
console.log(anotherString);

const newStringone="    shivam     "

console.log(newStringone.trim());
console.log(newStringone);


const url="https://sps.com/sps%20prakash"
console.log(url.replace('%20','_'))
console.log(url.includes('sundar'));





