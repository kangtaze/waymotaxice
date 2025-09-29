import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

// 模拟数据
const mockDashboardData = {
  totalUsers: 1240,
  totalInvestment: 562000,
  dailyReturns: 12500,
  activeInvestments: 780,
};

const mockRevenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5500 },
  { name: 'Jul', revenue: 7000 },
];

const mockUserActivityData = [
  { name: 'Mon', users: 400 },
  { name: 'Tue', users: 300 },
  { name: 'Wed', users: 500 },
  { name: 'Thu', users: 450 },
  { name: 'Fri', users: 600 },
  { name: 'Sat', users: 700 },
  { name: 'Sun', users: 550 },
];

// 模拟最近注册用户
const mockRecentUsers = [
  { id: 1, name: 'Alex Chen', email: 'alex@example.com', registered: '2023-07-15', status: 'active' },
  { id: 2, name: 'Maria Garcia', email: 'maria@example.com', registered: '2023-07-14', status: 'pending' },
  { id: 3, name: 'John Smith', email: 'john@example.com', registered: '2023-07-14', status: 'active' },
  { id: 4, name: 'Yuki Tanaka', email: 'yuki@example.com', registered: '2023-07-13', status: 'active' },
  { id: 5, name: 'Sofia Rodriguez', email: 'sofia@example.com', registered: '2023-07-12', status: 'inactive' },
];

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [dashboardData, setDashboardData] = useState(mockDashboardData);

  // 模拟登录检查
  useEffect(() => {
    const loggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 简单验证
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('adminLoggedIn', 'true');
      setIsLoggedIn(true);
      toast.success('Login successful!');
    } else {
      toast.error('Invalid username or password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    toast.success('Logged out successfully');
  };

  // 登录表单
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden border border-slate-200"
        >
          <div className="p-8">
            <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">Admin Login</h2>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-1">Username</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <i className="fa-solid fa-user"></i>
                  </span>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors shadow-sm"
                    required
                    placeholder="Enter username"
                  />
                </div>
              </div>
              
              <div className="relative">
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <i className="fa-solid fa-lock"></i>
                  </span>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors shadow-sm"
                    required
                    placeholder="Enter password"
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-colors duration-300"
              >
                Login
              </button>
              
              <div className="text-center text-sm text-slate-500">
                <p>Username: admin</p>
                <p>Password: admin123</p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // 仪表盘内容
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      {/* 顶部导航 */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <i className="fa-solid fa-chart-line text-purple-600 text-2xl mr-2"></i>
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center"
          >
            <i className="fa-solid fa-sign-out-alt mr-2"></i> Logout
          </button>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="container mx-auto px-4 py-8">
        {/* 数据概览卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500 mb-1">Total Users</p>
                <h3 className="text-3xl font-bold">{dashboardData.totalUsers.toLocaleString()}</h3>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <i className="fa-solid fa-users text-blue-600 text-xl"></i>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-500 flex items-center">
                <i className="fa-solid fa-arrow-up mr-1"></i> 12%
              </span>
              <span className="text-slate-500 ml-2">vs last month</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500 mb-1">Total Investment</p>
                <h3 className="text-3xl font-bold">${dashboardData.totalInvestment.toLocaleString()}</h3>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <i className="fa-solid fa-money-bill-wave text-green-600 text-xl"></i>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-500 flex items-center">
                <i className="fa-solid fa-arrow-up mr-1"></i> 8.5%
              </span>
              <span className="text-slate-500 ml-2">vs last month</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500 mb-1">Daily Returns</p>
                <h3 className="text-3xl font-bold">${dashboardData.dailyReturns.toLocaleString()}</h3>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <i className="fa-solid fa-chart-line text-purple-600 text-xl"></i>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-500 flex items-center">
                <i className="fa-solid fa-arrow-up mr-1"></i> 5.2%
              </span>
              <span className="text-slate-500 ml-2">vs yesterday</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500 mb-1">Active Investments</p>
                <h3 className="text-3xl font-bold">{dashboardData.activeInvestments.toLocaleString()}</h3>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <i className="fa-solid fa-briefcase text-orange-600 text-xl"></i>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-500 flex items-center">
                <i className="fa-solid fa-arrow-up mr-1"></i> 3.8%
              </span>
              <span className="text-slate-500 ml-2">vs last week</span>
            </div>
          </motion.div>
        </div>

        {/* 图表区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <h3 className="text-lg font-bold mb-4">Revenue Trend</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRevenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#8884d8" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <h3 className="text-lg font-bold mb-4">User Activity</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockUserActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#82ca9d" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* 最近用户表格 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Recent Users</h3>
            <button className="text-purple-600 hover:text-purple-800 font-medium flex items-center">
              View All <i className="fa-solid fa-chevron-right ml-1 text-xs"></i>
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead>
                <tr>
                  <th className="px-4 py-3 bg-slate-50 text-left text-xs font-medium text-slate-500 uppercase tracking-wider rounded-tl-lg">ID</th>
                  <th className="px-4 py-3 bg-slate-50 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 bg-slate-50 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 bg-slate-50 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Registered Date</th>
                  <th className="px-4 py-3 bg-slate-50 text-left text-xs font-medium text-slate-500 uppercase tracking-wider rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {mockRecentUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{user.id}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-800">{user.name}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-600">{user.email}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-600">{user.registered}</td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : user.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}>
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-slate-500">
            © {new Date().getFullYear()} Admin Dashboard. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AdminDashboard;