import { Nav } from '@/components/ui/Nav';
import { Footer } from '@/components/ui/Footer';
import { Projects } from '@/components/sections/Projects';

export const metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-background pt-24">
        <Projects standalone />
      </main>
      <Footer />
    </>
  );
}
