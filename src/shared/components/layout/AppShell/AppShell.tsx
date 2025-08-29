import { Outlet } from 'react-router-dom';
import { Navigation } from '../Navigation';
import { Breadcrumbs } from '../Breadcrumbs';

export function AppShell() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="flex flex-col">
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 py-4">
            <Breadcrumbs />
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
