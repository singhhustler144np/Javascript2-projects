let product = {
  name : "Laptop",
  price : 85000,
  category : "Electronics"
};

// Add a brand property
product.brand = "Acer";

// Update the price
product.price = 65000;

// Change the category
product.category = "Computer";

// Delete the brand property
delete product.brand;
console.log(product);
