import AdminSidebar from '@/components/layout/AdminSidebar';
import { Toaster } from 'react-hot-toast';

export const metadata = { title: 'Admin – Betinho Supply' };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-zinc-950 text-white overflow-hidden">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6">{children}</div>
      </main>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: { background: '#18181b', color: '#fff', border: '1px solid #3f3f46' },
          success: { iconTheme: { primary: '#facc15', secondary: '#000' } },
        }}
      />
    </div>
  );
}
