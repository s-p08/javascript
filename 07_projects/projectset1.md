
# project related to DOM

## project link
[click here](https://stackblitz.com/edit/dom-project-chaiaurcode?file=index.html)

#Solution code

## project 1

```javascript
console.log("shivam")

const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');

buttons.forEach(function (button) {
  console.log(button);
  button.addEventListener('click', function (e) {
    console.log(e.target);
    if (e.target.id === 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'grey') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'white') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'red') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'blue') {
      body.style.backgroundColor = e.target.id;
    }
  });
});

```



## project 2 
```javascript


const form=document.querySelector('form');
// this usecase if you will use it will wrong 
// const height=parseInt(socument.queryselector(#height).value)

form.addEventListener('submit',function(e){
  e.preventDefault();
  const height=parseInt(document.querySelector('#height').value);
  const weight=parseInt(document.querySelector('#weight').value);
  const results=document.querySelector('#results');

  if(height==='' || height<0 || isNaN(height)){
    results.innerHTML=`please give a valid height ${height}`;
  } else if(weight==='' || weight<0 || isNaN(weight)){
    results.innerHTML=`please give a valid weight ${weight}`;
  } else {
   const bmi= (weight/((height*height)/10000)).toFixed(2)
   // show the result 
   results.innerHTML=`<span>${bmi}</span>`;
  }
  
});




## project 3 code
``` java script


const clock = document.getElementById('clock');
// const clock=document.queryselector('#clock')
setInterval(function () {
  let date = new Date();
  clock.innerText = date.toLocaleTimeString();
}, 1000);

```
