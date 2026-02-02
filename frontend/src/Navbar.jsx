import { Bell, Search, UserCircle } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search..."
          className="bg-gray-100 dark:bg-gray-700 rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="flex items-center space-x-4">
        <button className="relative text-gray-600 dark:text-gray-300 hover:text-primary">
          <Bell size={24} />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-800"></span>
        </button>
        <div className="flex items-center space-x-2">
          <UserCircle size={32} className="text-gray-500" />
          <div>
            <p className="font-semibold text-sm">John Doe</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Standard User</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;