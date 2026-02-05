import { Link, Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { LayoutDashboard, Users, Wallet, ArrowRightLeft } from 'lucide-react';
import clsx from 'clsx';

export function Layout() {
  const location = useLocation();

  const navItem = (path: string, label: string, icon: React.ReactNode) => {
    const isActive = location.pathname === path;
    return (
      <Link
        to={path}
        className={clsx(
          "flex items-center gap-2 px-4 py-2 rounded-md transition-colors",
          isActive 
            ? "bg-blue-600 text-white" 
            : "text-gray-600 hover:bg-gray-100"
        )}
      >
        {icon}
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* MUDANÇA AQUI: De 'top-right' para 'bottom-right' */}
      <Toaster position="bottom-right" richColors />
      
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-blue-700">
            <Wallet className="w-8 h-8" />
            <span>Controle Residencial</span>
          </div>
          
          <nav className="flex gap-2">
            {navItem('/', 'Dashboard', <LayoutDashboard size={20} />)}
            {navItem('/pessoas', 'Pessoas', <Users size={20} />)}
            {navItem('/categorias', 'Categorias', <ArrowRightLeft size={20} />)}
            {navItem('/transacoes', 'Transações', <Wallet size={20} />)}
          </nav>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-gray-100 border-t py-6 text-center text-gray-500 text-sm">
        <p>Desenvolvido para Teste Técnico</p>
      </footer>
    </div>
  );
}