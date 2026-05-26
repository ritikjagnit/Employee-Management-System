import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserCheck, 
  UserMinus, 
  Briefcase,
  TrendingUp,
  Clock
} from 'lucide-react';
import { employeeAPI } from '../services/api';
import { toast } from 'react-hot-toast';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeCount: 0,
    inactiveCount: 0,
    departments: [],
    recentHires: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await employeeAPI.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard statistics');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-32"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96 lg:col-span-2"></div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96"></div>
        </div>
      </div>
    );
  }

  const statCards = [
    { 
      title: 'Total Employees', 
      value: stats.totalEmployees, 
      icon: Users, 
      color: 'bg-blue-50 text-blue-600',
      trend: '+12% this month'
    },
    { 
      title: 'Active Employees', 
      value: stats.activeCount, 
      icon: UserCheck, 
      color: 'bg-emerald-50 text-emerald-600',
      trend: '+5% this month'
    },
    { 
      title: 'Inactive Employees', 
      value: stats.inactiveCount, 
      icon: UserMinus, 
      color: 'bg-rose-50 text-rose-600',
      trend: '-2% this month'
    },
    { 
      title: 'Departments', 
      value: stats.departments.length, 
      icon: Briefcase, 
      color: 'bg-purple-50 text-purple-600',
      trend: 'No change'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of your employee statistics</p>
        </div>
        <button 
          onClick={fetchStats}
          className="text-sm text-accent-600 hover:text-accent-700 font-medium flex items-center bg-accent-50 px-3 py-1.5 rounded-md transition-colors"
        >
          <TrendingUp size={16} className="mr-1.5" />
          Refresh
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-3xl font-bold text-navy-900 mt-2">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-500">
              <span className="text-emerald-500 font-medium">{stat.trend.split(' ')[0]}</span> {stat.trend.substring(stat.trend.indexOf(' '))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Hires */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-navy-900">Recent Hires</h2>
          </div>
          <div className="p-6">
            {stats.recentHires.length === 0 ? (
              <div className="text-center py-8 text-gray-500 flex flex-col items-center">
                <Clock className="h-12 w-12 text-gray-300 mb-3" />
                <p>No recent hires found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                      <th className="pb-3 px-4">Employee</th>
                      <th className="pb-3 px-4">Role</th>
                      <th className="pb-3 px-4">Joined Date</th>
                      <th className="pb-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {stats.recentHires.map((employee) => (
                      <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            {employee.photo_url ? (
                              <img src={employee.photo_url} alt="" className="w-8 h-8 rounded-full mr-3 object-cover border border-gray-200" />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center mr-3 font-bold text-sm">
                                {employee.full_name.charAt(0)}
                              </div>
                            )}
                            <div>
                              <p className="font-medium text-gray-900">{employee.full_name}</p>
                              <p className="text-xs text-gray-500">{employee.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-sm text-gray-900">{employee.position}</p>
                          <p className="text-xs text-gray-500">{employee.department}</p>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {new Date(employee.date_of_joining).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            employee.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}>
                            {employee.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Department Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-navy-900">Department Breakdown</h2>
          </div>
          <div className="p-6">
            {stats.departments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No data available.</p>
            ) : (
              <div className="space-y-4">
                {stats.departments.map((dept, index) => {
                  const percentage = Math.round((dept.count / stats.totalEmployees) * 100);
                  // Different colors for progress bars
                  const colors = ['bg-accent-500', 'bg-blue-500', 'bg-purple-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500'];
                  const colorClass = colors[index % colors.length];

                  return (
                    <div key={dept.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-700">{dept.name}</span>
                        <span className="text-gray-500">{dept.count} ({percentage}%)</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${colorClass}`} 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
