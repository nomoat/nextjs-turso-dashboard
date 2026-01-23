import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Create table
    await query(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        image_url TEXT NOT NULL,
        name TEXT NOT NULL,
        description TEXT DEFAULT '',
        status TEXT NOT NULL CHECK(status IN ('active', 'inactive', 'archived')),
        price REAL NOT NULL,
        stock INTEGER NOT NULL,
        available_at TEXT NOT NULL
      )
    `);

    // Check if data already exists
    const existing = await query('SELECT COUNT(*) as count FROM products');
    if (Number(existing.rows[0][0]) > 0) {
      return Response.json({
        message: 'Database already seeded',
        count: existing.rows[0][0]
      });
    }

    // Seed data
    const products = [
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/smartphone-gaPvyZW6aww0IhD3dOpaU6gBGILtcJ.webp', name: 'Smartphone X Pro', description: 'Latest flagship smartphone with 5G connectivity and advanced camera system', status: 'active', price: 999.00, stock: 150 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/earbuds-3rew4JGdIK81KNlR8Edr8NBBhFTOtX.webp', name: 'Wireless Earbuds Ultra', description: 'Premium wireless earbuds with active noise cancellation', status: 'active', price: 199.00, stock: 300 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/home-iTeNnmKSMnrykOS9IYyJvnLFgap7Vw.webp', name: 'Smart Home Hub', description: 'Central control hub for all your smart home devices', status: 'inactive', price: 149.00, stock: 200 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/tv-H4l26crxtm9EQHLWc0ddrsXZ0V0Ofw.webp', name: '4K Ultra HD Smart TV', description: '65-inch 4K display with HDR support and streaming apps', status: 'active', price: 799.00, stock: 50 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/laptop-9bgUhjY491hkxiMDeSgqb9R5I3lHNL.webp', name: 'Gaming Laptop Pro', description: 'High-performance gaming laptop with RTX graphics', status: 'active', price: 1299.00, stock: 75 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/headset-lYnRnpjDbZkB78lS7nnqEJFYFAUDg6.webp', name: 'VR Headset Plus', description: 'Immersive virtual reality headset with 120Hz display', status: 'archived', price: 349.00, stock: 120 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/watch-S2VeARK6sEM9QFg4yNQNjHFaHc3sXv.webp', name: 'Smartwatch Elite', description: 'Feature-rich smartwatch with health monitoring', status: 'active', price: 249.00, stock: 250 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/speaker-4Zk0Ctx5AvxnwNNTFWVK4Gtpru4YEf.webp', name: 'Bluetooth Speaker Max', description: 'Portable speaker with 360-degree sound', status: 'inactive', price: 99.00, stock: 400 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/charger-GzRr0NSkCj0ZYWkTMvxXGZQu47w9r5.webp', name: 'Portable Charger Super', description: '20000mAh power bank with fast charging', status: 'active', price: 59.00, stock: 500 },
      { imageUrl: 'https://uwja77bygk2kgfqe.public.blob.vercel-storage.com/thermostat-8GnK2LDE3lZAjUVtiBk61RrSuqSTF7.webp', name: 'Smart Thermostat Pro', description: 'Energy-efficient smart thermostat with learning capabilities', status: 'archived', price: 199.00, stock: 175 }
    ];

    const now = new Date().toISOString();

    for (const product of products) {
      await query(
        'INSERT INTO products (image_url, name, description, status, price, stock, available_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [product.imageUrl, product.name, product.description, product.status, product.price, product.stock, now]
      );
    }

    return Response.json({
      message: 'Database seeded successfully',
      count: products.length
    });
  } catch (error) {
    console.error('Seed error:', error);
    return Response.json(
      { error: 'Failed to seed database', details: String(error) },
      { status: 500 }
    );
  }
}
