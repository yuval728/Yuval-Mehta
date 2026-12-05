import { Nav } from '@/components/ui/Nav';
import { Footer } from '@/components/ui/Footer';
import { Blog } from '@/components/sections/Blog';

export const metadata = { title: 'Writing' };
export const revalidate = 3600;

export default function BlogPage() {
  return (<><Nav /><main className="min-h-screen bg-background pt-24"><Blog all /></main><Footer /></>);
}
