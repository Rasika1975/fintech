import { Link } from 'react-router-dom';
import { ArrowLeftRight, Landmark, PlusCircle, BookOpen } from 'lucide-react';

const actions = [
  { name: 'Deposit', icon: PlusCircle, path: '/deposit', color: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300' },
  { name: 'Withdraw', icon: Landmark, path: '/withdraw', color: 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300' },
  { name: 'Transfer', icon: ArrowLeftRight, path: '/transfer', color: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' },
  { name: 'Passbook', icon: BookOpen, path: '/passbook', color: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300' },
];

const QuickActions = () => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
      <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action) => (
          <Link key={action.name} to={action.path} className="flex flex-col items-center justify-center p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-100 dark:border-gray-700">
            <div className={`p-3 rounded-full mb-2 ${action.color}`}><action.icon size={24} /></div>
            <span className="text-sm font-medium">{action.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default QuickActions;