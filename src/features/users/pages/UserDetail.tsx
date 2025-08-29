import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

export function UserDetailPage() {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">User Details</h1>
        <p className="text-muted-foreground">User ID: {id}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-card text-card-foreground rounded-lg shadow-lg p-6 border"
      >
        <p>User details for user {id} would be displayed here.</p>
      </motion.div>
    </div>
  );
}
