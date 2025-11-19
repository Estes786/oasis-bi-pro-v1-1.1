"use client";

import { BarChart3, TrendingUp, Users, DollarSign, ArrowUpRight, ArrowDownRight, Zap, Target } from "lucide-react";
import { AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
  // Mock data - in production, fetch from Supabase
  const stats = {
    revenue: { value: "Rp 45.2M", change: "+12.5%", trend: "up" as const },
    users: { value: "1,234", change: "+8.3%", trend: "up" as const },
    conversion: { value: "3.2%", change: "-0.5%", trend: "down" as const },
    events: { value: "89,542", change: "+15.2%", trend: "up" as const },
  };

  // REAL Recharts Data - Revenue Trend (30 days)
  const revenueData = [
    { day: '1 Nov', revenue: 3200000, target: 3000000 },
    { day: '3 Nov', revenue: 2800000, target: 3000000 },
    { day: '5 Nov', revenue: 3500000, target: 3000000 },
    { day: '7 Nov', revenue: 4100000, target: 3000000 },
    { day: '9 Nov', revenue: 3800000, target: 3000000 },
    { day: '11 Nov', revenue: 4500000, target: 3000000 },
    { day: '13 Nov', revenue: 5200000, target: 3000000 },
    { day: '15 Nov', revenue: 4800000, target: 3000000 },
    { day: '17 Nov', revenue: 5500000, target: 3000000 },
    { day: '19 Nov', revenue: 6200000, target: 3000000 },
  ];

  // Traffic Sources Pie Chart
  const trafficData = [
    { name: 'Organic Search', value: 42, color: '#3B82F6' },
    { name: 'Direct', value: 28, color: '#10B981' },
    { name: 'Social Media', value: 18, color: '#F59E0B' },
    { name: 'Referral', value: 12, color: '#EF4444' },
  ];

  // Conversion Funnel Bar Chart
  const conversionData = [
    { stage: 'Landing', users: 10000, rate: 100 },
    { stage: 'Product View', users: 6500, rate: 65 },
    { stage: 'Add to Cart', users: 2800, rate: 28 },
    { stage: 'Checkout', users: 1200, rate: 12 },
    { stage: 'Purchase', users: 850, rate: 8.5 },
  ];

  // Hourly Activity Line Chart
  const hourlyData = [
    { hour: '00:00', events: 120 },
    { hour: '03:00', events: 80 },
    { hour: '06:00', events: 150 },
    { hour: '09:00', events: 420 },
    { hour: '12:00', events: 680 },
    { hour: '15:00', events: 750 },
    { hour: '18:00', events: 920 },
    { hour: '21:00', events: 580 },
    { hour: '24:00', events: 280 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-2">Real-time analytics dan AI-powered insights untuk bisnis Anda</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<DollarSign className="w-8 h-8" />}
            title="Total Revenue"
            value={stats.revenue.value}
            change={stats.revenue.change}
            trend={stats.revenue.trend}
          />
          <StatCard
            icon={<Users className="w-8 h-8" />}
            title="Active Users"
            value={stats.users.value}
            change={stats.users.change}
            trend={stats.users.trend}
          />
          <StatCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Conversion Rate"
            value={stats.conversion.value}
            change={stats.conversion.change}
            trend={stats.conversion.trend}
          />
          <StatCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="Total Events"
            value={stats.events.value}
            change={stats.events.change}
            trend={stats.events.trend}
          />
        </div>

        {/* AI Insights Alert */}
        <div className="mb-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-start space-x-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <Zap className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-2">🤖 AI Insight Detected!</h3>
              <p className="text-blue-100 mb-3">
                Your revenue increased by 45% this week compared to last week. Traffic from organic search is the main driver (+72%). 
                Consider increasing marketing budget on SEO content.
              </p>
              <div className="flex space-x-4">
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-semibold backdrop-blur-sm transition-colors">
                  View Detailed Analysis
                </button>
                <button className="bg-white text-purple-600 hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                  Apply Recommendations
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* REAL Charts - Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Trend - Area Chart */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
              Revenue Trend (30 Days)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" stroke="#6B7280" tick={{ fontSize: 12 }} />
                <YAxis stroke="#6B7280" tick={{ fontSize: 12 }} tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                <Tooltip formatter={(value: any) => [`Rp ${(value / 1000000).toFixed(2)}M`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="target" stroke="#9CA3AF" strokeWidth={1} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Traffic Sources - Pie Chart */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2 text-blue-600" />
              Traffic Sources
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: any) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => [`${value}%`, 'Traffic Share']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* REAL Charts - Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Conversion Funnel - Bar Chart */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2 text-orange-600" />
              Conversion Funnel
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={conversionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis type="number" stroke="#6B7280" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="stage" stroke="#6B7280" tick={{ fontSize: 12 }} width={100} />
                <Tooltip formatter={(value: any) => [`${value.toLocaleString()} users`, 'Count']} />
                <Bar dataKey="users" fill="#F59E0B" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Hourly Activity - Line Chart */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
              Hourly Activity
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="hour" stroke="#6B7280" tick={{ fontSize: 12 }} />
                <YAxis stroke="#6B7280" tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value: any) => [`${value} events`, 'Activity']} />
                <Line type="monotone" dataKey="events" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <ActivityItem
              title="New user signed up from Jakarta"
              time="2 minutes ago"
              type="user"
            />
            <ActivityItem
              title="Revenue milestone reached: Rp 45M"
              time="1 hour ago"
              type="revenue"
            />
            <ActivityItem
              title="⚠️ Anomaly detected: Conversion rate dropped 15%"
              time="3 hours ago"
              type="alert"
            />
            <ActivityItem
              title="New integration connected: Google Analytics"
              time="5 hours ago"
              type="integration"
            />
            <ActivityItem
              title="AI Insight: Best performing product identified"
              time="6 hours ago"
              type="ai"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm py-3 px-4 rounded-lg text-left transition-colors">
              <div className="font-semibold">📊 View Full Analytics</div>
              <div className="text-sm text-blue-100 mt-1">Detailed metrics & insights</div>
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm py-3 px-4 rounded-lg text-left transition-colors">
              <div className="font-semibold">🔌 Connect Data Source</div>
              <div className="text-sm text-blue-100 mt-1">Add new integration</div>
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm py-3 px-4 rounded-lg text-left transition-colors">
              <div className="font-semibold">📈 Generate Report</div>
              <div className="text-sm text-blue-100 mt-1">Export CSV/PDF report</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
}

function StatCard({ icon, title, value, change, trend }: StatCardProps) {
  const isPositive = trend === "up";
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="text-blue-600">{icon}</div>
        <div className={`flex items-center text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
          {change}
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-sm text-gray-600">{title}</div>
    </div>
  );
}

function ActivityItem({ title, time, type }: { title: string; time: string; type: string }) {
  const getIcon = () => {
    switch (type) {
      case "user": return "👤";
      case "revenue": return "💰";
      case "alert": return "⚠️";
      case "integration": return "🔌";
      case "ai": return "🤖";
      default: return "📊";
    }
  };

  return (
    <div className="flex items-start space-x-3 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 px-2 rounded transition-colors">
      <span className="text-2xl">{getIcon()}</span>
      <div className="flex-1">
        <p className="text-gray-900">{title}</p>
        <p className="text-sm text-gray-500">{time}</p>
      </div>
    </div>
  );
}
