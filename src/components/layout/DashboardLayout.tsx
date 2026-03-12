import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Loading } from '@/components/Loading';
import { useAuth } from '@/contexts/AuthContext';

export function DashboardLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Pages where header should be hidden
  const hideHeaderPages: string[] = [];
  const shouldHideHeader = hideHeaderPages.some(page => location.pathname.startsWith(page));

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:pl-64 transition-all duration-300">
        {!shouldHideHeader && <Header />}
        <main className={`${shouldHideHeader ? 'relative h-screen overflow-hidden' : 'p-4 md:p-6 pb-20 md:pb-6'}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
