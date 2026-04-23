import { motion } from 'framer-motion'
import { HardDrive, TrendingUp, Database, Shield } from 'lucide-react'

const StorageMetrics = ({ stats }) => {
  const storagePercentage = ((stats.usedStorage / stats.totalStorage) * 100).toFixed(1)

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Database className="w-6 h-6 text-infra-teal" />
        Storage Metrics
      </h2>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-gray-400">Storage Utilization</span>
            <span className="text-sm font-semibold">{storagePercentage}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-infra-cyan to-infra-emerald h-3 rounded-full transition-all"
              style={{ width: `${storagePercentage}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-glass-100 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <HardDrive className="w-4 h-4 text-infra-cyan" />
              <span className="text-xs text-gray-400">Used</span>
            </div>
            <p className="text-lg font-bold">{(stats.usedStorage / 1024).toFixed(1)} PB</p>
          </div>
          <div className="p-3 bg-glass-100 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-infra-emerald" />
              <span className="text-xs text-gray-400">Free</span>
            </div>
            <p className="text-lg font-bold">{((stats.totalStorage - stats.usedStorage) / 1024).toFixed(1)} PB</p>
          </div>
        </div>

        <div className="p-3 bg-glass-100 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-infra-purple" />
            <span className="text-sm font-semibold">Replication Factor</span>
          </div>
          <p className="text-2xl font-bold">3x</p>
          <p className="text-xs text-gray-400 mt-1">Data redundancy across nodes</p>
        </div>
      </div>
    </div>
  )
}

export default StorageMetrics
