import { motion } from 'framer-motion';
import { DashboardCard } from '../components/DashboardCard';

export function DashboardPage() {
  const stats = [
    {
      title: 'Total Users',
      value: '2,543',
      description: 'Active users this month',
      trend: 12,
    },
    {
      title: 'Revenue',
      value: '$45,231',
      description: 'Total revenue this month',
      trend: 8,
    },
    {
      title: 'Orders',
      value: '1,234',
      description: 'Orders processed',
      trend: -3,
    },
    {
      title: 'Growth',
      value: '23.5%',
      description: 'Growth rate',
      trend: 15,
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your app today.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <DashboardCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card text-card-foreground rounded-lg shadow-lg p-6 border"
        >
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">User Action {item}</p>
                  <p className="text-sm text-muted-foreground">2 hours ago</p>
                </div>
                <div className="w-2 h-2 bg-primary rounded-full" />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card text-card-foreground rounded-lg shadow-lg p-6 border"
        >
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full text-left p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors">
              Create New User
            </button>
            <button className="w-full text-left p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors">
              Generate Report
            </button>
            <button className="w-full text-left p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors">
              View Analytics
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
