import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  Users, 
  FileCheck, 
  AlertCircle, 
  ChevronRight,
  Filter
} from 'lucide-react';
import { mockApplications } from '../data/mockData';
import { formatLakhs } from '../lib/utils';
import { StatusBadge } from '../components/StatusBadge';

export function Dashboard() {
  const navigate = useNavigate();

  // Calculate stats
  const totalApps = mockApplications.length;
  const totalAmount = mockApplications.reduce((acc, app) => acc + app.amountRequested, 0);
  const pendingApps = mockApplications.filter(app => ['Draft', 'Risk Review', 'Credit Committee Review'].includes(app.status)).length;
  const approvedApps = mockApplications.filter(app => app.status === 'Approved').length;

  const stats = [
    { 
      label: 'Total Applications', 
      value: totalApps, 
      icon: Users,
      color: 'bg-blue-500'
    },
    { 
      label: 'Pipeline Value', 
      value: formatLakhs(totalAmount), 
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    { 
      label: 'Pending Review', 
      value: pendingApps, 
      icon: AlertCircle,
      color: 'bg-orange-500'
    },
    { 
      label: 'Approved (MTD)', 
      value: approvedApps, 
      icon: FileCheck,
      color: 'bg-green-500'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, Amit. Here's what's happening today.</p>
        </div>
        <button 
          onClick={() => navigate('/applications/new')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          + New Application
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</h3>
              </div>
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon size={20} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Applications */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Recent Applications</h2>
          <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 border border-gray-200 rounded-lg px-3 py-1.5">
            <Filter size={16} />
            Filter
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">Application ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Internal Risk Rating</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockApplications.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{app.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{app.customer.businessName}</p>
                      <p className="text-gray-500 text-xs">{app.customer.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium">{formatLakhs(app.amountRequested)}</td>
                  <td className="px-6 py-4 text-gray-500">{app.applicationDate}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="px-6 py-4">
                    {['Credit Committee Review', 'Approved', 'Rejected'].includes(app.status) && app.internalRiskRating ? (
                      <span className="font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">
                        {app.internalRiskRating}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => navigate(`/applications/${app.id}`)}
                      className="text-blue-600 hover:text-blue-800 font-medium text-xs flex items-center gap-1"
                    >
                      View <ChevronRight size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-100 text-center">
          <button className="text-sm text-gray-500 hover:text-gray-900 font-medium">
            View All Applications
          </button>
        </div>
      </motion.div>
    </div>
  );
}
