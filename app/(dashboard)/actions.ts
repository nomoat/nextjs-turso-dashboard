'use server';

import {
  createProduct as dbCreateProduct,
  updateProduct as dbUpdateProduct,
  deleteProductById
} from '@/lib/db';
import { revalidatePath } from 'next/cache';

interface ProductFormData {
  name: string;
  description: string;
  price: string;
  stock: string;
  status: 'active' | 'inactive' | 'archived';
  imageUrl: string;
}

interface ActionResult {
  success: boolean;
  error?: string;
}

export async function createProduct(data: ProductFormData): Promise<ActionResult> {
  try {
    await dbCreateProduct({
      name: data.name,
      description: data.description || '',
      price: parseFloat(data.price),
      stock: parseInt(data.stock, 10),
      status: data.status,
      imageUrl: data.imageUrl
    });

    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Failed to create product:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create product'
    };
  }
}

export async function updateProduct(
  id: number,
  data: ProductFormData
): Promise<ActionResult> {
  try {
    await dbUpdateProduct(id, {
      name: data.name,
      description: data.description || '',
      price: parseFloat(data.price),
      stock: parseInt(data.stock, 10),
      status: data.status,
      imageUrl: data.imageUrl
    });

    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Failed to update product:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update product'
    };
  }
}

export async function deleteProduct(id: number): Promise<ActionResult> {
  try {
    await deleteProductById(id);
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Failed to delete product:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete product'
    };
  }
}
