const Goals = () => {
    const goals = [
      { name: 'Car Fund', target: 500000, current: 150000, color: 'bg-blue-500' },
      { name: 'Vacation', target: 100000, current: 45000, color: 'bg-green-500' },
      { name: 'Emergency', target: 200000, current: 180000, color: 'bg-yellow-500' },
    ];
  
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Savings Goals 🎯</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal) => (
            <div key={goal.name} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
              <h3 className="font-bold text-lg">{goal.name}</h3>
              <p className="text-sm text-gray-500 mb-4">₹{goal.current.toLocaleString()} / ₹{goal.target.toLocaleString()}</p>
              <div className="w-full bg-gray-200 rounded-full h-3"><div className={`${goal.color} h-3 rounded-full`} style={{ width: `${(goal.current / goal.target) * 100}%` }}></div></div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  export default Goals;