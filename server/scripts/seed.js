
require('dotenv').config();

const { pool } = require('../config/db');

const products = [
  // ELECTRONICS
  {
    title: 'Bluetooth Headphones',
    category: 'electronics',
    price: 3499,
    stock: 18,
    rating: 4.6,
    description: 'Premium wireless headphones with a comfortable design.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Smart Watch',
    category: 'electronics',
    price: 5999,
    stock: 12,
    rating: 4.4,
    description: 'Modern smartwatch for everyday use and fitness tracking.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Portable Speaker',
    category: 'electronics',
    price: 2799,
    stock: 20,
    rating: 4.3,
    description: 'Compact speaker with a stylish design.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'USB Charger',
    category: 'electronics',
    price: 1299,
    stock: 35,
    rating: 4.2,
    description: 'Convenient charging accessory for everyday devices.',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Laptop Backpack',
    category: 'electronics',
    price: 4200,
    stock: 9,
    rating: 4.5,
    description: 'Minimal everyday backpack with practical storage.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Wireless Mouse',
    category: 'electronics',
    price: 1699,
    stock: 27,
    rating: 4.4,
    description: 'Sleek wireless mouse for work and study.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&auto=format&fit=crop&q=80'
  },

  // CLOTHING
  {
    title: 'Cotton T-Shirt',
    category: 'clothing',
    price: 1499,
    stock: 40,
    rating: 4.1,
    description: 'Comfortable everyday cotton T-shirt.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Denim Jacket',
    category: 'clothing',
    price: 4999,
    stock: 8,
    rating: 4.7,
    description: 'Classic denim jacket with a timeless look.',
    image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Running Shoes',
    category: 'clothing',
    price: 6500,
    stock: 14,
    rating: 4.8,
    description: 'Sporty shoes designed for everyday movement.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Canvas Sneakers',
    category: 'clothing',
    price: 3800,
    stock: 16,
    rating: 4.2,
    description: 'Casual sneakers for a relaxed everyday outfit.',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Winter Hoodie',
    category: 'clothing',
    price: 3200,
    stock: 22,
    rating: 4.5,
    description: 'Soft and cozy hoodie for colder days.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Leather Wallet',
    category: 'clothing',
    price: 1750,
    stock: 12,
    rating: 4.0,
    description: 'Minimal wallet with a classic leather finish.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80'
  },

  // BOOKS
  {
    title: 'The Alchemist',
    category: 'books',
    price: 950,
    stock: 25,
    rating: 4.6,
    description: 'A bestselling inspirational fiction novel.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Atomic Habits',
    category: 'books',
    price: 1350,
    stock: 17,
    rating: 4.8,
    description: 'A practical guide to building better habits.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'The Silent Patient',
    category: 'books',
    price: 1100,
    stock: 13,
    rating: 4.4,
    description: 'A gripping psychological thriller.',
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Deep Work',
    category: 'books',
    price: 1250,
    stock: 11,
    rating: 4.5,
    description: 'A book about focus and productive working habits.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'The Great Gatsby',
    category: 'books',
    price: 850,
    stock: 19,
    rating: 4.3,
    description: 'A classic novel of ambition and the American dream.',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Sketchbook',
    category: 'books',
    price: 700,
    stock: 26,
    rating: 4.7,
    description: 'A blank sketchbook for notes, ideas and creativity.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80'
  },

  // HOME
  {
    title: 'Coffee Mug',
    category: 'home',
    price: 650,
    stock: 30,
    rating: 4.2,
    description: 'Minimal ceramic mug for your coffee breaks.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Table Lamp',
    category: 'home',
    price: 2400,
    stock: 7,
    rating: 4.4,
    description: 'Elegant table lamp for a warm interior.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Cushion',
    category: 'home',
    price: 950,
    stock: 24,
    rating: 4.1,
    description: 'Soft decorative cushion for your living space.',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Water Bottle',
    category: 'home',
    price: 799,
    stock: 32,
    rating: 4.3,
    description: 'Reusable bottle for daily hydration.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Desk Organizer',
    category: 'home',
    price: 1150,
    stock: 15,
    rating: 4.0,
    description: 'Keep your workspace clean and organized.',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Plant Pot',
    category: 'home',
    price: 500,
    stock: 18,
    rating: 4.5,
    description: 'Decorative plant pot for indoor greenery.',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80'
  },

  // SPORTS
  {
    title: 'Yoga Mat',
    category: 'sports',
    price: 2200,
    stock: 10,
    rating: 4.6,
    description: 'Comfortable exercise mat for yoga and stretching.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Football',
    category: 'sports',
    price: 1800,
    stock: 21,
    rating: 4.3,
    description: 'Football for practice and recreational games.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Tennis Racket',
    category: 'sports',
    price: 5200,
    stock: 6,
    rating: 4.2,
    description: 'Lightweight racket for recreational tennis.',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Skipping Rope',
    category: 'sports',
    price: 550,
    stock: 28,
    rating: 4.1,
    description: 'Simple fitness accessory for cardio workouts.',
    image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07f?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Dumbbell Set',
    category: 'sports',
    price: 4500,
    stock: 5,
    rating: 4.5,
    description: 'Strength training weights for home workouts.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&auto=format&fit=crop&q=80'
  },
  {
    title: 'Sports Gloves',
    category: 'sports',
    price: 999,
    stock: 14,
    rating: 4.1,
    description: 'Comfortable training gloves for gym sessions.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=80'
  }
];

async function seedProducts() {
  try {
    console.log('Connecting to database...');

    await pool.query('TRUNCATE TABLE products RESTART IDENTITY CASCADE');

    for (const product of products) {
      await pool.query(
        `INSERT INTO products
        (title, description, price, category, image, stock, rating)
        VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          product.title,
          product.description,
          product.price,
          product.category,
          product.image,
          product.stock,
          product.rating
        ]
      );
    }

    console.log(`Successfully seeded ${products.length} products!`);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedProducts();
