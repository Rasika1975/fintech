import { User } from 'lucide-react';

const Profile = () => {
  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
      <div className="flex items-center space-x-4 mb-8">
        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full"><User size={48} className="text-gray-500" /></div>
        <div><h2 className="text-2xl font-bold">John Doe</h2><p className="text-gray-500">Premium Member</p></div>
      </div>
      <div className="space-y-4">
        <div className="p-4 border rounded-lg dark:border-gray-700"><p className="text-sm text-gray-500">Email</p><p className="font-medium">john.doe@example.com</p></div>
        <div className="p-4 border rounded-lg dark:border-gray-700"><p className="text-sm text-gray-500">Phone</p><p className="font-medium">+91 98765 43210</p></div>
        <div className="p-4 border rounded-lg dark:border-gray-700"><p className="text-sm text-gray-500">Address</p><p className="font-medium">123 Fintech Street, Mumbai, India</p></div>
      </div>
    </div>
  );
};
export default Profile;