import 'server-only';

// Turso HTTP API - no npm packages needed!
const TURSO_URL = process.env.TURSO_DATABASE_URL?.replace('libsql://', 'https://') || '';
const TURSO_TOKEN = process.env.TURSO_AUTH_TOKEN || '';

export interface QueryResult {
  columns: string[];
  rows: any[][];
}

/**
 * Execute SQL query via Turso HTTP API
 */
export async function query(sql: string, args: any[] = []): Promise<QueryResult> {
  const response = await fetch(`${TURSO_URL}/v2/pipeline`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TURSO_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      requests: [
        {
          type: 'execute',
          stmt: {
            sql,
            args: args.map(a => ({ type: 'text', value: String(a) }))
          }
        },
        { type: 'close' }
      ]
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Turso query failed: ${error}`);
  }

  const result = await response.json();
  const execResult = result.results[0];

  if (execResult.type === 'error') {
    throw new Error(`SQL error: ${execResult.error.message}`);
  }

  return {
    columns: execResult.response.result.cols.map((c: any) => c.name),
    rows: execResult.response.result.rows.map((r: any) => r.map((cell: any) => cell.value))
  };
}

/**
 * Convert row array to object using column names
 */
export function rowToObject<T>(columns: string[], row: any[]): T {
  const obj: any = {};
  columns.forEach((col, i) => {
    // Convert snake_case to camelCase
    const key = col.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
    obj[key] = row[i];
  });
  return obj as T;
}

// Product type
export interface Product {
  id: number;
  imageUrl: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'archived';
  price: number;
  stock: number;
  availableAt: string;
}

// Input type for creating/updating products
export interface ProductInput {
  imageUrl: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'archived';
  price: number;
  stock: number;
}

export async function getProducts(
  search: string,
  offset: number,
  statusFilter?: 'active' | 'inactive' | 'archived'
): Promise<{
  products: Product[];
  newOffset: number | null;
  totalProducts: number;
}> {
  // Build WHERE clause
  const conditions: string[] = [];
  const args: any[] = [];

  if (search) {
    conditions.push('name LIKE ?');
    args.push(`%${search}%`);
  }

  if (statusFilter) {
    conditions.push('status = ?');
    args.push(statusFilter);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  // Search mode (no pagination)
  if (search) {
    const result = await query(
      `SELECT * FROM products ${whereClause} LIMIT 1000`,
      args
    );
    return {
      products: result.rows.map(row => rowToObject<Product>(result.columns, row)),
      newOffset: null,
      totalProducts: result.rows.length
    };
  }

  // Pagination mode
  if (offset === null) {
    return { products: [], newOffset: null, totalProducts: 0 };
  }

  const countResult = await query(`SELECT COUNT(*) as count FROM products ${whereClause}`, args);
  const totalProducts = Number(countResult.rows[0][0]);

  const productsResult = await query(
    `SELECT * FROM products ${whereClause} ORDER BY id DESC LIMIT 5 OFFSET ?`,
    [...args, offset]
  );

  const products = productsResult.rows.map(row =>
    rowToObject<Product>(productsResult.columns, row)
  );

  const newOffset = products.length >= 5 ? offset + 5 : null;

  return {
    products,
    newOffset,
    totalProducts
  };
}

export async function getProductById(id: number): Promise<Product | null> {
  const result = await query('SELECT * FROM products WHERE id = ?', [id]);
  if (result.rows.length === 0) {
    return null;
  }
  return rowToObject<Product>(result.columns, result.rows[0]);
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const now = new Date().toISOString();
  await query(
    'INSERT INTO products (image_url, name, description, status, price, stock, available_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [input.imageUrl, input.name, input.description, input.status, input.price, input.stock, now]
  );

  // Get the inserted product
  const result = await query('SELECT * FROM products ORDER BY id DESC LIMIT 1');
  return rowToObject<Product>(result.columns, result.rows[0]);
}

export async function updateProduct(id: number, input: ProductInput): Promise<Product> {
  await query(
    'UPDATE products SET image_url = ?, name = ?, description = ?, status = ?, price = ?, stock = ? WHERE id = ?',
    [input.imageUrl, input.name, input.description, input.status, input.price, input.stock, id]
  );

  const result = await query('SELECT * FROM products WHERE id = ?', [id]);
  return rowToObject<Product>(result.columns, result.rows[0]);
}

export async function deleteProductById(id: number): Promise<void> {
  await query('DELETE FROM products WHERE id = ?', [id]);
}
