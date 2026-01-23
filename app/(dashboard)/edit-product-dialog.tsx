'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { ProductForm, ProductFormData } from './product-form';
import { updateProduct } from './actions';
import { toast } from '@/components/ui/sonner';
import { Product } from '@/lib/db';

interface EditProductDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditProductDialog({
  product,
  open,
  onOpenChange
}: EditProductDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    try {
      const result = await updateProduct(product.id, data);
      if (result.success) {
        toast.success('Product updated successfully');
        onOpenChange(false);
      } else {
        toast.error(result.error || 'Failed to update product');
      }
    } catch {
      toast.error('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
          <DialogDescription>
            Update the product details below.
          </DialogDescription>
        </DialogHeader>
        <ProductForm
          product={product}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Update Product"
        />
      </DialogContent>
    </Dialog>
  );
}
