// const a = 10;
// var b = 20;
// let c = 10;

// console.log (d);


// function(n){
//     consple.
// }
// () => { }  // we can also use it in the place of function
// console.log(isEven(4));
const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const btn3 = document.getElementById('btn3');
btn1.addEventListener('click', ()=>  {
    document.body.style.backgroundColor = "grey"
})
btn2.addEventListener('click', ()=>  {
    document.body.style.backgroundColor = "red"
})
btn3.addEventListener('click', ()=>  {
    document.body.style.backgroundColor = "blue"
})