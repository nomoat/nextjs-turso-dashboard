import { Card, CardContent } from '@/components/ui/card';
import { Package, DollarSign, TrendingUp, Archive } from 'lucide-react';
import { Product } from '@/lib/db';

interface StatsHeaderProps {
  products: Product[];
}

export function StatsHeader({ products }: StatsHeaderProps) {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.status === 'active').length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  const stats = [
    {
      label: 'Total Products',
      value: totalProducts,
      icon: Package,
      description: 'Products in catalog'
    },
    {
      label: 'Active Products',
      value: activeProducts,
      icon: TrendingUp,
      description: `${totalProducts > 0 ? Math.round((activeProducts / totalProducts) * 100) : 0}% of total`
    },
    {
      label: 'Total Value',
      value: `$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      description: 'Inventory value'
    },
    {
      label: 'Total Stock',
      value: totalStock.toLocaleString(),
      icon: Archive,
      description: 'Units in inventory'
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </div>
              <stat.icon className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
