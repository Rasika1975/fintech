import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Landmark, History, BookUser, Target, BarChart2, User, LogOut, Settings } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Transfer', icon: ArrowLeftRight, path: '/transfer' },
  { name: 'Deposit', icon: Landmark, path: '/deposit' },
  { name: 'Withdraw', icon: Landmark, path: '/withdraw' },
  { name: 'Transactions', icon: History, path: '/transactions' },
  { name: 'Passbook', icon: BookUser, path: '/passbook' },
  { name: 'Goals', icon: Target, path: '/goals' },
  { name: 'Analytics', icon: BarChart2, path: '/analytics' },
  { name: 'Profile', icon: User, path: '/profile' },
];

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-md flex-col justify-between hidden lg:flex">
      <div>
        <div className="p-6 text-center">
          <h1 className="text-2xl font-bold text-primary">🏦 SMART FINBANK</h1>
        </div>
        <nav className="mt-6">
          <ul>
            {navItems.map((item) => (
              <li key={item.name} className="px-4">
                <NavLink
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `flex items-center p-3 my-1 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'bg-blue-100 dark:bg-blue-900/50 text-primary font-semibold'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button className="flex items-center w-full p-3 rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-700">
            <Settings className="w-5 h-5 mr-3" />
            <span>Settings</span>
        </button>
        <button className="flex items-center w-full p-3 mt-1 rounded-lg transition-colors duration-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30">
            <LogOut className="w-5 h-5 mr-3" />
            <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;