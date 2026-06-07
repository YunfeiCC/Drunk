import { Link, useLocation } from 'react-router-dom';
import { GlassWater, FlaskConical, BookOpen, Plus, Settings } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '探索配方', icon: GlassWater },
    { path: '/materials', label: '材料管理', icon: FlaskConical },
    { path: '/recipes', label: '我的配方', icon: BookOpen },
  ];

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <GlassWater className="h-8 w-8 text-secondary" />
            <span className="text-xl font-bold">Drunker</span>
          </div>
          
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
            <Link
              to="/recipes/new"
              className="flex items-center gap-2 ml-2 px-4 py-2 bg-secondary text-primary font-semibold rounded-lg hover:bg-yellow-400 transition-all"
            >
              <Plus className="h-5 w-5" />
              <span className="hidden sm:inline">新建配方</span>
            </Link>
          </div>
          
          <Link
            to="/settings"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              location.pathname === '/settings'
                ? 'bg-white/20 text-white'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Settings className="h-5 w-5" />
            <span className="hidden sm:inline">设置</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
