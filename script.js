// import './shoppingCart.js'; 
// import { addToCart,totalPrice as price, qt } from './shoppingCart.js';

// addToCart('bread', 5);
// console.log(price, qt);




console.log('Importing module');

// import * as ShoppingCart from './shoppingCart.js';
// ShoppingCart.addToCart('bread', 5);
// console.log(ShoppingCart.totalPrice);

// import add, { addToCart,totalPrice as price, qt } from './shoppingCart.js';


// import add from './shoppingCart.js';
import { add } from './shoppingCart.js';
add('pizza', 2);
add('bread', 3);
add('coca cola', 5); 


// console.log(cart);

//   const ShoppingCart2 = (function() {
//     const cart = [];
//     const shippingCost = 10;
//     const totalPrice = 237;
//     const totalQuantity = 23;

//     const addToCart = function (product, quantity) {
//       cart.push({ product, quantity });
//       console.log(
//         `${quantity} ${product} added to cart (shipping cost is ${shippingCost})`
//       );
//     };

//     const orderStock = function (product, quantity) {
//       cart.push({ product, quantity });
//       console.log(
//         `${quantity} ${product} added to cart (shipping cost is ${shippingCost})`
//       );
//     };
 
//     return {
//       addToCart,
//       orderStock,
//       cart,
//       totalPrice,
//       totalQuantity
//     };
// })();

// ShoppingCart2.addToCart('apples', 4);
// ShoppingCart2.addToCart('pizza', 2);
// console.log(ShoppingCart2.cart);
// console.log(ShoppingCart2.shippingCost);



// export.addToCart = function (product, quantity) {
//   cart.push({ product, quantity });
//   console.log(
//     `${quantity} ${product} added to cart (shipping cost is ${shippingCost})`
//   );
// };

// const {addToCart} = require('./shoppingCart.js');


// import cloneDeep from './node_modules/lodash-es/cloneDeep.js';
import cloneDeep from './node_modules/lodash-es/cloneDeep.js';

const state = {
  cart: [
    { product: 'bread', quantity: 5 },
    { product: 'pizza', quantity: 5 },
  ],
  user: { loggedIn: true },
};

const stateClone = Object.assign({}, state);
const stateDeepClone = cloneDeep(state);

state.user.loggedIn = false;
console.log(stateClone);
console.log(stateDeepClone);

// definisikan cart dari state
const { cart } = state;

class Person {
  #greeting = 'Hey';
  constructor(name) {
    this.name = name;
    console.log(`${this.#greeting}, ${this.name}`);
  }
}
const jonas = new Person('Jonas');

console.log('Jonas' ?? null);

console.log(cart.find(el => el.quantity >= 2));
Promise.resolve('TEST').then(x => console.log(x));


