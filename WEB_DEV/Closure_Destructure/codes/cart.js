// Q3, Q4, Q5. Shopping Cart Feature using Closures

function shoppingCart() {
    let cartItems = []; // Private array managed by the closure

    // Q3: Returns the current cart items array
    function getCartItems() {
        return cartItems;
    }

    // Q4: Adds item, increments quantity for duplicates
    function addItem(product) {
        // Check if the item already exists in the cart
        const existingItem = cartItems.find(item => item.id === product.id);

        if (existingItem) {
            // Duplicate found: increment quantity
            existingItem.quantity += 1;
        } else {
            // New item: add it with quantity 1
            cartItems.push({ 
                id: product.id, 
                name: product.name, 
                price: product.price, 
                quantity: 1 
            });
        }
    }
    
    // Q5: Removes item by product id
    function removeItem(productId) {
        // Filter out the item with the matching productId
        cartItems = cartItems.filter(item => item.id !== productId);
    }

    return {
        getCartItems,
        addItem,
        removeItem
    };
}

const cart = shoppingCart();

// --- Q3 Testing ---
console.log('\n--- Q3 Test (Initial Cart) ---');
console.log('Cart Items:', cart.getCartItems()); // OUTPUT: Cart Items: []

// --- Q4 Testing ---
const product1 = { id: 1, name: 'Product 1', price: 10 };
const product2 = { id: 2, name: 'Product 2', price: 20 };

cart.addItem(product1);
cart.addItem(product2);
cart.addItem(product1); // Duplicate addition

console.log('\n--- Q4 Test (Add Items) ---');
console.log('Cart Items:', cart.getCartItems()); 
/* Expected OUTPUT:
[
  { id: 1, name: 'Product 1', price: 10, quantity: 2 },
  { id: 2, name: 'Product 2', price: 20, quantity: 1 }
]
*/

// --- Q5 Testing ---
cart.removeItem(2); // Remove Product 2

console.log('\n--- Q5 Test (Remove Item) ---');
console.log('Cart Items:', cart.getCartItems()); 
// Expected OUTPUT: [ { id: 1, name: 'Product 1', price: 10, quantity: 2} ]