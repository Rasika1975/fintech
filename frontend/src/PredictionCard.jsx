import { TrendingDown } from 'lucide-react';

const PredictionCard = () => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-red-500">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center"><TrendingDown size={16} className="mr-2" /> AI Prediction</h3>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">At your current spending rate, your balance may dip below <strong>₹10,000</strong> in 15 days.</p>
    </div>
  );
};
export default PredictionCard;