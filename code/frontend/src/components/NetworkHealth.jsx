import { motion } from 'framer-motion'
import { Activity, Zap, Clock, CheckCircle } from 'lucide-react'

const NetworkHealth = () => {
  const metrics = [
    { label: 'Latency', value: '12ms', icon: Zap, color: 'text-infra-cyan' },
    { label: 'Throughput', value: '8.5 GB/s', icon: Activity, color: 'text-infra-teal' },
    { label: 'Response Time', value: '45ms', icon: Clock, color: 'text-infra-emerald' },
    { label: 'Success Rate', value: '99.9%', icon: CheckCircle, color: 'text-infra-purple' },
  ]

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Activity className="w-6 h-6 text-infra-emerald" />
        Network Health
      </h2>

      <div className="space-y-3">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-3 bg-glass-100 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <metric.icon className={`w-5 h-5 ${metric.color}`} />
              <span className="text-sm text-gray-400">{metric.label}</span>
            </div>
            <span className="font-semibold">{metric.value}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-infra-emerald/10 border border-infra-emerald/30 rounded-xl">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-infra-emerald" />
          <span className="text-sm text-infra-emerald">All systems operational</span>
        </div>
      </div>
    </div>
  )
}

export default NetworkHealth
