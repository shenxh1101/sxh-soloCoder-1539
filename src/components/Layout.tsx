import { NavLink } from 'react-router-dom';
import {
  Home,
  PlusCircle,
  ListOrdered,
  Search,
  BarChart3,
} from 'lucide-react';

const navItems = [
  { path: '/', label: '工作台', icon: Home },
  { path: '/receive', label: '收衣登记', icon: PlusCircle },
  { path: '/orders', label: '衣物列表', icon: ListOrdered },
  { path: '/pickup', label: '取衣查询', icon: Search },
  { path: '/statistics', label: '统计报表', icon: BarChart3 },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center text-xl">
                🧺
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-wide">洁衣坊干洗管理系统</h1>
                <p className="text-xs text-slate-400">Dry Cleaning Management</p>
              </div>
            </div>
            <div className="text-sm text-slate-400">
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                weekday: 'long',
              })}
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                    isActive
                      ? 'border-cyan-500 text-cyan-600 bg-cyan-50'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  );
}
