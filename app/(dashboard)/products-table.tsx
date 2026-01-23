'use client';

import {
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  Table
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Product } from './product';
import { Product as ProductType } from '@/lib/db';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ProductsTable({
  products,
  offset,
  totalProducts,
  statusFilter
}: {
  products: ProductType[];
  offset: number;
  totalProducts: number;
  statusFilter?: 'active' | 'inactive' | 'archived';
}) {
  const router = useRouter();
  const productsPerPage = 5;

  const buildUrl = (newOffset: number) => {
    const params = new URLSearchParams();
    if (statusFilter) params.set('status', statusFilter);
    if (newOffset > 0) params.set('offset', String(newOffset));
    const queryString = params.toString();
    return queryString ? `/?${queryString}` : '/';
  };

  function prevPage() {
    router.back();
  }

  function nextPage() {
    router.push(buildUrl(offset), { scroll: false });
  }

  // Calculate display range
  const currentStart = Math.max(0, Math.min(offset - productsPerPage, totalProducts) + 1);
  const currentEnd = Math.min(offset, totalProducts);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Products</CardTitle>
        <CardDescription>
          Manage your products and view their sales performance.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Package className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">No products found</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {statusFilter
                ? `No ${statusFilter} products yet. Create one to get started.`
                : 'Get started by adding your first product.'}
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Image</span>
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Price</TableHead>
                <TableHead className="hidden md:table-cell">Stock</TableHead>
                <TableHead className="hidden md:table-cell">
                  Created at
                </TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <Product key={product.id} product={product} />
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
      {products.length > 0 && (
        <CardFooter>
          <form className="flex items-center w-full justify-between">
            <div className="text-xs text-muted-foreground">
              Showing{' '}
              <strong>
                {currentStart}-{currentEnd}
              </strong>{' '}
              of <strong>{totalProducts}</strong> products
            </div>
            <div className="flex">
              <Button
                formAction={prevPage}
                variant="ghost"
                size="sm"
                type="submit"
                disabled={offset === productsPerPage || offset === 0}
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Prev
              </Button>
              <Button
                formAction={nextPage}
                variant="ghost"
                size="sm"
                type="submit"
                disabled={offset >= totalProducts}
              >
                Next
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </CardFooter>
      )}
    </Card>
  );
}
