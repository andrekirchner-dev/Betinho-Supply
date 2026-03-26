import { getUsers } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import { Search, User, Star } from 'lucide-react';

export default async function ClientesPage() {
  const { data: users, total } = await getUsers(1, 50);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-white text-2xl font-black">Clientes</h1>
        <p className="text-zinc-500 text-sm">{total} cliente{total !== 1 ? 's' : ''} cadastrado{total !== 1 ? 's' : ''}</p>
      </div>

      <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 max-w-sm">
        <Search size={16} className="text-zinc-500" />
        <input placeholder="Buscar por nome, e-mail..." className="flex-1 bg-transparent text-white text-sm placeholder-zinc-500 focus:outline-none" />
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Cliente</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden md:table-cell">Telefone</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell">Cadastro</th>
                <th className="text-center px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">Pontos</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Perfil</th>
              </tr>
            </thead>
            <tbody>
              {users.filter((u) => u.role === 'customer').map((user) => (
                <tr key={user.id} className="border-b border-zinc-800 last:border-0 hover:bg-zinc-800/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-yellow-400/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-yellow-400 text-sm font-bold">{user.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{user.name}</p>
                        <p className="text-zinc-500 text-xs">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-zinc-400 text-sm">{user.phone ?? '—'}</span>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className="text-zinc-400 text-sm">{formatDate(user.createdAt)}</span>
                  </td>
                  <td className="px-4 py-3 text-center hidden lg:table-cell">
                    <div className="flex items-center justify-center gap-1">
                      <Star size={13} className="text-yellow-400" />
                      <span className="text-zinc-300 text-sm font-medium">{user.loyaltyPoints}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-xs text-yellow-400 hover:underline flex items-center gap-1">
                      <User size={12} /> Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
