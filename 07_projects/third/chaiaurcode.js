const clock = document.getElementById('clock');
// const clock=document.queryselector('#clock')
setInterval(function () {
  let date = new Date();
  clock.innerText = date.toLocaleTimeString();
}, 1000);
