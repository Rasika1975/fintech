import { Zap } from 'lucide-react';

const PersonalityCard = () => {
  return (
    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
      <div className="flex items-center space-x-2 mb-2"><Zap className="text-yellow-300" size={20} /><span className="text-xs font-bold uppercase tracking-wider opacity-80">Financial Personality</span></div>
      <h3 className="text-xl font-bold">Risky Spender 🔥</h3>
      <p className="text-sm mt-2 opacity-90">You often spend on impulse purchases. Try setting a weekly limit!</p>
    </div>
  );
};
export default PersonalityCard;