// ============================
// Product Class
// ============================

class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

// ============================
// ShoppingCartItem Class
// ============================

class ShoppingCartItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }

  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

// ============================
// ShoppingCart Class
// ============================

class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(product, quantity) {
    const item = new ShoppingCartItem(product, quantity);
    this.items.push(item);
  }

  removeItem(productId) {
    this.items = this.items.filter((item) => item.product.id !== productId);
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.getTotalPrice(), 0);
  }

  displayCart() {
    console.log("Shopping Cart:");

    this.items.forEach((item) => {
      console.log(
        `${item.product.name} - Quantity: ${item.quantity} - Total: $${item.getTotalPrice()}`,
      );
    });

    console.log(`Cart Total: $${this.getTotal()}`);
  }
}

// ============================
// Tests
// ============================

// 1. Create products
const product1 = new Product(1, "T-shirt", 20);
const product2 = new Product(2, "Jeans", 50);
const product3 = new Product(3, "Shoes", 80);

// 2. Create a shopping cart
const cart = new ShoppingCart();

// 3. Add items to the cart
cart.addItem(product1, 2);
cart.addItem(product2, 1);
cart.addItem(product3, 1);

// 4. Display the cart
cart.displayCart();

// 5. Remove an item from the cart
cart.removeItem(2);

// 6. Display the cart again
console.log("After removing Jeans:");
cart.displayCart();
