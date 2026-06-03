"use client";

import { Card, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Settings, TrendingUp, Bell, Users, Activity, Cloud, Zap } from "lucide-react";

const chartData = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 700 },
  { name: "Mar", users: 200 },
  { name: "Apr", users: 600 },
];

const activities = [
  "New user registered",
  "Post approved by Admin",
  "Settings updated",
  "New comment received",
];

export default function AdminHome() {
  return (
    <div className="relative min-h-screen w-full p-8 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 overflow-x-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-[size:60px_60px]" />
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30" />

      {/* Main content */}
      <div className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-2"
        >
          <h1 className="text-4xl font-bold text-gray-800 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-gray-500 font-medium">System Management Console</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
        >
          {[ 
            { title: "Users", value: "1,234", icon: Users, color: "from-blue-500 to-purple-500" },
            { title: "Posts", value: "567", icon: FileText, color: "from-purple-500 to-pink-500" },
            { title: "Settings", value: "5 Pending", icon: Settings, color: "from-gray-600 to-gray-500" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="rounded-2xl shadow-lg bg-gradient-to-br via-white/50 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 flex flex-col items-center gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${item.color} shadow-md`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-700">{item.title}</h2>
                  <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Chart + Activity Feed */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Chart */}
          <motion.div
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200/50"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-bold mb-6 text-gray-700 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-purple-500" /> 
              <span className="bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent">
                Monthly Analytics
              </span>
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis 
                    dataKey="name" 
                    stroke="#94a3b8" 
                    tick={{ fill: '#64748b' }}
                  />
                  <YAxis 
                    stroke="#94a3b8" 
                    tick={{ fill: '#64748b' }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(255, 255, 255, 0.9)',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Bar 
                    dataKey="users"
                    fill="url(#barGradient)"
                    radius={[8, 8, 4, 4]}
                    animationBegin={100}
                    animationDuration={800}
                  />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200/50"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-xl font-bold mb-6 text-gray-700 flex items-center gap-3">
              <Bell className="w-6 h-6 text-blue-500" />
              <span className="bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent">
                Recent Activities
              </span>
            </h2>
            <div className="space-y-4">
              <AnimatePresence>
                {activities.map((activity, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-gray-50/50 hover:bg-gray-100/30 rounded-xl transition-all group border border-gray-200/30"
                    whileHover={{ translateX: 4 }}
                  >
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                    <Activity className="w-5 h-5 text-gray-500" />
                    <p className="text-gray-600 flex-1">{activity}</p>
                    <span className="text-sm text-gray-400">2h ago</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Additional Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* System Status */}
          <motion.div
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200/50"
            whileHover={{ scale: 1.005 }}
          >
            <h2 className="text-xl font-bold mb-6 text-gray-700 flex items-center gap-3">
              <Cloud className="w-6 h-6 text-blue-500" />
              <span className="bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent">
                System Health
              </span>
            </h2>
            <div className="space-y-5">
              {["Server Load", "Database Health", "API Response"].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-gray-600">{item}</span>
                  <div className="w-32 h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-green-400 to-blue-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.random() * 30 + 60}%` }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200/50"
            whileHover={{ scale: 1.005 }}
          >
            <h2 className="text-xl font-bold mb-6 text-gray-700 flex items-center gap-3">
              <Zap className="w-6 h-6 text-yellow-500" />
              <span className="bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent">
                Quick Actions
              </span>
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {["Send Alert", "Generate Report", "Add User", "System Check"].map((action, i) => (
                <motion.button
                  key={i}
                  className="p-4 bg-gradient-to-b from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 rounded-xl text-gray-700 font-medium transition-all 
                  border border-gray-200/50 shadow-sm hover:shadow-md"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {action}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}