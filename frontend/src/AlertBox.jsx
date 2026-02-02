import { AlertTriangle, Info, CheckCircle } from 'lucide-react';

const AlertBox = ({ title, message, type = 'info' }) => {
  const styles = {
    warning: { bg: 'bg-yellow-50 dark:bg-yellow-900/20', text: 'text-yellow-800 dark:text-yellow-200', icon: AlertTriangle, iconColor: 'text-yellow-500' },
    info: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-800 dark:text-blue-200', icon: Info, iconColor: 'text-blue-500' },
    success: { bg: 'bg-green-50 dark:bg-green-900/20', text: 'text-green-800 dark:text-green-200', icon: CheckCircle, iconColor: 'text-green-500' },
  };

  const style = styles[type] || styles.info;
  const Icon = style.icon;

  return (
    <div className={`p-4 rounded-xl border border-transparent ${style.bg} ${style.text} flex items-start space-x-3`}>
      <Icon className={`w-5 h-5 mt-0.5 ${style.iconColor}`} />
      <div><h4 className="font-semibold text-sm">{title}</h4><p className="text-xs mt-1 opacity-90">{message}</p></div>
    </div>
  );
};
export default AlertBox;