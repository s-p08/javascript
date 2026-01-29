const marvel_Heros=["Thor","Ironman","Spiderman"]
const dc_heros=["superman","flash","batman"]
marvel_Heros.push(dc_heros)

console.log(marvel_Heros);
console.log(marvel_Heros[3][1]);

// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros);


const all_new_heros=[...marvel_Heros,...dc_heros]
console.log(all_new_heros);



const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_anoter_array=another_array.flat(Infinity)
console.log(another_array);



console.log(Array.isArray("shivam"));
console.log(Array.from("shivam"));
console.log(Array.from({name:"shivam"})) ///   INTERSTING CASE 


let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3));

