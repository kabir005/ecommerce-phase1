const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';

const categories = ['Electronics','Clothing','Home','Books','Sports','Beauty'];
function randChoice(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

async function seed(){
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB for seeding');
  await Product.deleteMany({});
  const products = [];
  for(let i=1;i<=120;i++){
    products.push({
      name: `Sample Product ${i}`,
      description: `This is a description for sample product ${i}.`,
      price: Number((Math.random()*200 + 5).toFixed(2)),
      category: randChoice(categories),
      image: `https://picsum.photos/seed/product${i}/400/300`,
      inStock: Math.random() > 0.1
    });
  }
  await Product.insertMany(products);
  console.log('Inserted', products.length, 'products');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
