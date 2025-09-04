const express = require('express')
const app = express()
const port = 3000


let products = [
  { id: 12, name: "Lenovo Legion 10", category: "Electronics", price: "65,000.00", quantity: 120, seller: "JD Shop" },
  { id: 14, name: "iPhone 15 Pro", category: "Electronics", price: "78,999.00", quantity: 87, seller: "DC Electronics" },
  { id: 29, name: "Kiowa Rice Cooker", category: "Home & Appliances", price: "450.00", quantity: 45, seller: "AI Store" },
  { id: 70, name: "JBL Speaker", category: "Electronics", price: "10,000.00", quantity: 70, seller: "AI Store" },
  { id: 24, name: "Standard Iron", category: "Home & Appliances", price: "185.00", quantity: 28, seller: "XYZ Shop" },
  { id: 30, name: "Coxia Smart TV", category: "Electronics", price: "25,000.00", quantity: 50, seller: "JD Shop" },
  { id: 16, name: "Johnson Baby Bath Soap", category: "Skin Care", price: "75.00", quantity: 28, seller: "AI Store" },
  { id: 59, name: "Poco F6 Pro", category: "Electronics", price: "20,500.00", quantity: 50, seller: "DC Electronics" },
  { id: 31, name: "Bench Polo Shirt", category: "Mens Wear", price: "789.99", quantity: 100, seller: "Bench Official" }
];


app.get('/api/developer', (req, res) => {
  res.send('RODOLFO F. ARTAJO JR.');
});


app.get('/api/products', (req, res) => {
  res.json(products);
});


app.get('/api/products/electronics', (req, res) => {
  const electronics = products.filter(p => p.category.toLowerCase() === 'electronics');
  res.json(electronics);
});


app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  product ? res.json(product) : res.status(404).send('Product not found');
});


app.post('/api/products/add', (req, res) => {
  const newProduct = req.body;
  if (!newProduct.id) return res.status(400).send('Product ID is required');
  products.push(newProduct);
  res.status(201).json(newProduct);
});


app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).send('Product not found');

  products[index] = { ...products[index], ...req.body };
  res.json(products[index]);
});


app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).send('Product not found');

  const deleted = products.splice(index, 1);
  res.json(deleted[0]);
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
