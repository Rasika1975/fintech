const Analytics = () => {
    const categories = [
      { name: 'Food & Dining', value: 35, color: 'bg-orange-500' },
      { name: 'Shopping', value: 25, color: 'bg-blue-500' },
      { name: 'Bills & Utilities', value: 20, color: 'bg-red-500' },
      { name: 'Entertainment', value: 15, color: 'bg-purple-500' },
      { name: 'Others', value: 5, color: 'bg-gray-500' },
    ];
  
    return (
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Spending Analysis 📊</h2>
        <div className="space-y-4">
          {categories.map((cat) => (
            <div key={cat.name}>
              <div className="flex justify-between text-sm mb-1"><span>{cat.name}</span><span>{cat.value}%</span></div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4"><div className={`${cat.color} h-4 rounded-full`} style={{ width: `${cat.value}%` }}></div></div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  export default Analytics;