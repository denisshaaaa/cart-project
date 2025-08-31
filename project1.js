let cartQuantity = 0;
let showQuantity = document.querySelector('.show');
let addCart = document.querySelector('.addToCart');
let addTwo = document.querySelector('.addTwo');
let addThree = document.querySelector('.addThree');
let reset = document.querySelector('.reset');

showQuantity.addEventListener('click', ()=> console.log(`Cart Quanitity : ${cartQuantity} `));

addCart.addEventListener('click', ()=>{
  cartQuantity += 1;
  console.log(`Cart Quanitity : ${cartQuantity} `)
});

addTwo.addEventListener('click', ()=>{
  cartQuantity += 2;
  console.log(`Cart Quanitity : ${cartQuantity} `)
});

addThree.addEventListener('click', ()=>{
  cartQuantity += 3;
  console.log(`Cart Quanitity : ${cartQuantity} `)
});

reset.addEventListener('click', ()=>{
  console.log('Cart was reset.')
  cartQuantity = 0;
 console.log(`Cart Quanitity : ${cartQuantity}`)
});
