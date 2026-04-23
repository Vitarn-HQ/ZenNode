import { motion } from 'framer-motion'
import { Server, HardDrive, Activity, MapPin, Globe, Lock } from 'lucide-react'

const NodeGrid = ({ nodes }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-infra-emerald'
      case 'warning': return 'text-yellow-400'
      case 'offline': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-infra-emerald'
      case 'warning': return 'bg-yellow-400'
      case 'offline': return 'bg-red-400'
      default: return 'bg-gray-400'
    }
  }

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Server className="w-6 h-6 text-infra-cyan" />
        Storage Nodes
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 bg-glass-100 rounded-xl border border-glass-200"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${getStatusBg(node.status)} animate-pulse`} />
                <span className="font-semibold">{node.name}</span>
              </div>
              <span className={`text-xs capitalize ${getStatusColor(node.status)}`}>{node.status}</span>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                {node.location}
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Globe className="w-4 h-4" />
                {node.region}
              </div>
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-infra-cyan" />
                <span>{(node.used_storage / 1024).toFixed(1)} / {(node.total_storage / 1024).toFixed(1)} PB</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-infra-teal" />
                <span>{node.uptime}% uptime</span>
              </div>
            </div>

            <div className="mt-3">
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-infra-cyan to-infra-emerald h-2 rounded-full transition-all"
                  style={{ width: `${(node.used_storage / node.total_storage) * 100}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default NodeGrid
