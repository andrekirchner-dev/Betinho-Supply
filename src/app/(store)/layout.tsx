import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileMenu from '@/components/layout/MobileMenu';
import CartDrawer from '@/components/store/CartDrawer';
import { Toaster } from 'react-hot-toast';

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <MobileMenu />
      <CartDrawer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: { background: '#18181b', color: '#fff', border: '1px solid #3f3f46' },
          success: { iconTheme: { primary: '#facc15', secondary: '#000' } },
        }}
      />
      <main className="min-h-screen bg-zinc-950 text-white">
        <div className="max-w-7xl mx-auto px-4 py-6">{children}</div>
      </main>
      <Footer />
    </>
  );
}
