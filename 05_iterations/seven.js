const myNumers=[1,2,3,4,5,6,7,8,9,10]

// const newNums=myNumers.map((num)=>num+10)

const newNums=myNumers
.map((Num)=>Num*10)
.map((Num)=>Num+1)
.filter((Num)=>Num>=40)



console.log(newNums);

