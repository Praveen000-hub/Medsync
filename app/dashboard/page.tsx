'use client';
import { Package, Clock, CheckCircle, FileText, User, Settings, LogOut, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    { label: 'Total Orders', value: '12', icon: Package, color: 'bg-blue-100 text-blue-600' },
    { label: 'Pending', value: '2', icon: Clock, color: 'bg-orange-100 text-orange-600' },
    { label: 'Delivered', value: '10', icon: CheckCircle, color: 'bg-green-100 text-green-600' },
    { label: 'Prescriptions', value: '5', icon: FileText, color: 'bg-purple-100 text-purple-600' },
  ];

  const recentOrders = [
    { id: 'ORD-1234', items: 3, status: 'Delivered', date: '2026-01-08', total: 450 },
    { id: 'ORD-1235', items: 2, status: 'In Transit', date: '2026-01-10', total: 320 },
    { id: 'ORD-1236', items: 1, status: 'Processing', date: '2026-01-11', total: 180 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Dashboard</h1>
          <p className="text-gray-600">Welcome back, User!</p>
        </div>
        <Link href="/settings" className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Settings size={20} />
          Settings
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon size={24} />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Recent Orders</h2>
            </div>
            <div className="divide-y">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Package size={20} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.items} items</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'In Transit' ? 'bg-blue-100 text-blue-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {order.date}
                    </span>
                    <span className="font-semibold text-gray-900">₹{order.total}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t bg-gray-50">
              <Link href="/orders" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                View All Orders →
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Link href="/upload-rx" className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 border border-gray-200">
                <FileText size={20} className="text-blue-600" />
                <span className="font-medium">Upload Prescription</span>
              </Link>
              <Link href="/doctor-consult" className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 border border-gray-200">
                <User size={20} className="text-orange-600" />
                <span className="font-medium">Consult Doctor</span>
              </Link>
              <Link href="/subscription" className="flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 border border-gray-200">
                <Package size={20} className="text-purple-600" />
                <span className="font-medium">Auto Refill</span>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold mb-4">Account</h3>
            <div className="space-y-2">
              <Link href="/profile" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50">
                <User size={20} className="text-gray-600" />
                <span className="font-medium">My Profile</span>
              </Link>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600">
                <LogOut size={20} />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
