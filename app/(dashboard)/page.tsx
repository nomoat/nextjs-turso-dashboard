import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { File } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductsTable } from './products-table';
import { getProducts, query, rowToObject, Product } from '@/lib/db';
import { AddProductDialog } from './add-product-dialog';
import { StatsHeader } from './stats-header';

export const dynamic = 'force-dynamic';

export default async function ProductsPage(props: {
  searchParams: Promise<{ q: string; offset: string; status: string }>;
}) {
  const searchParams = await props.searchParams;
  const search = searchParams.q ?? '';
  const offset = searchParams.offset ?? 0;
  const status = searchParams.status as
    | 'active'
    | 'inactive'
    | 'archived'
    | undefined;

  const { products, newOffset, totalProducts } = await getProducts(
    search,
    Number(offset),
    status
  );

  // Get all products for stats (without pagination)
  const allProductsResult = await query('SELECT * FROM products');
  const allProducts = allProductsResult.rows.map((row) =>
    rowToObject<Product>(allProductsResult.columns, row)
  );

  // Get counts for each status (for badge display)
  const activeCount = allProducts.filter((p) => p.status === 'active').length;
  const inactiveCount = allProducts.filter(
    (p) => p.status === 'inactive'
  ).length;
  const archivedCount = allProducts.filter(
    (p) => p.status === 'archived'
  ).length;

  return (
    <div className="space-y-6">
      <StatsHeader products={allProducts} />
      <Tabs defaultValue={status || 'all'} className="space-y-4">
        <div className="flex items-center">
          <TabsList>
            <TabsTrigger value="all" asChild>
              <a href="/">All ({allProducts.length})</a>
            </TabsTrigger>
            <TabsTrigger value="active" asChild>
              <a href="/?status=active">Active ({activeCount})</a>
            </TabsTrigger>
            <TabsTrigger value="inactive" asChild>
              <a href="/?status=inactive">Draft ({inactiveCount})</a>
            </TabsTrigger>
            <TabsTrigger value="archived" className="hidden sm:flex" asChild>
              <a href="/?status=archived">Archived ({archivedCount})</a>
            </TabsTrigger>
          </TabsList>
          <div className="ml-auto flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-8 gap-1">
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Export
              </span>
            </Button>
            <AddProductDialog />
          </div>
        </div>
        <TabsContent value={status || 'all'} className="mt-0">
          <ProductsTable
            products={products}
            offset={newOffset ?? 0}
            totalProducts={totalProducts}
            statusFilter={status}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
