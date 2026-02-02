const ScoreCard = () => {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">Financial Discipline Score</h3>
        <div className="flex items-end justify-between mb-2">
          <span className="text-3xl font-bold text-primary">78</span>
          <span className="text-sm text-gray-400">/ 100</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
          <div className="bg-primary h-2.5 rounded-full" style={{ width: '78%' }}></div>
        </div>
        <p className="text-xs text-gray-500 mt-3">Top 15% of users this month.</p>
      </div>
    );
  };
  export default ScoreCard;