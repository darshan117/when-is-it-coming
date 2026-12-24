import type { Metadata } from 'next';
import { BrandCatalog } from '@/components/BrandCatalog';

export const metadata: Metadata = {
  title: 'Brands',
  description: 'Browse tracked restaurant brands and their international expansion.',
};

export default function BrandsPage() {
  return <BrandCatalog />;
}
