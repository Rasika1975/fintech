import StatCard from './StatCard';
import QuickActions from './QuickActions';
import TransactionTable from './TransactionTable';
import PersonalityCard from './PersonalityCard';
import ScoreCard from './ScoreCard';
import PredictionCard from './PredictionCard';
import AlertBox from './AlertBox';
import { DollarSign, TrendingUp, TrendingDown, Repeat } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: 'Account Balance', value: '₹1,50,320.75', icon: <DollarSign className="text-white" />, color: 'bg-blue-500' },
    { title: 'Total Deposits', value: '₹2,50,000', icon: <TrendingUp className="text-white" />, color: 'bg-green-500' },
    { title: 'Total Withdrawals', value: '₹99,679.25', icon: <TrendingDown className="text-white" />, color: 'bg-red-500' },
    { title: 'Total Transactions', value: '128', icon: <Repeat className="text-white" />, color: 'bg-yellow-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4">Welcome back, John!</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          <QuickActions />
          <TransactionTable limit={5} />
        </div>

        {/* Side column for AI features */}
        <div className="space-y-6">
          <AlertBox 
            title="High-value transfer detected" 
            message="A transfer of ₹25,000 was made. If this wasn't you, please secure your account."
            type="warning"
          />
          <PersonalityCard />
          <ScoreCard />
          <PredictionCard />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;