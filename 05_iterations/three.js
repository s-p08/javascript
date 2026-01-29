
// for  of

//  ["" , "" , ""]
// [{} , {} , {}]

const arr=[1,2,3,4,5]


for (const num of arr) {
   // console.log(num);
    
}

const greeting="Hello World"
for (const greet of greeting) {
  //  console.log(`each char is ${greet}`);
    
}

/// MAPS 

const map = new Map()
map.set('IN',"INDIA")
map.set('USA',"UNITED STATE OF AMERICA ")
map.set('FR',"FRANCE")
map.set('IN',"INDIA")  
//  repeation is not allowed in map

//   console.log(map);

for (const [key , value]of map) {
    // console.log(key,':-',value);
    
}

const myObject={
    game1 : 'NFS' ,
    game2 : 'Spiderman'

}
// for (const [key,value] of myObject) {
//     console.log(key,':-',value);
    
// }

