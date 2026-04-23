import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HardDrive, Server, Activity, AlertCircle, TrendingUp, Globe, Lock, Zap } from 'lucide-react'
import NodeGrid from './components/NodeGrid'
import StorageMetrics from './components/StorageMetrics'
import NetworkHealth from './components/NetworkHealth'

function App() {
  const [nodes, setNodes] = useState([])
  const [networkStats, setNetworkStats] = useState({
    totalStorage: 0,
    usedStorage: 0,
    activeNodes: 0,
    networkUptime: 99.9
  })

  useEffect(() => {
    fetchNodes()
    const interval = setInterval(() => {
      fetchNodes()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchNodes = async () => {
    try {
      const response = await fetch('/api/nodes')
      const data = await response.json()
      setNodes(data)
      
      const totalStorage = data.reduce((sum, node) => sum + node.total_storage, 0)
      const usedStorage = data.reduce((sum, node) => sum + node.used_storage, 0)
      const activeNodes = data.filter(node => node.status === 'active').length
      
      setNetworkStats({
        totalStorage,
        usedStorage,
        activeNodes,
        networkUptime: 99.9
      })
    } catch (error) {
      console.error('Error fetching nodes:', error)
    }
  }

  const storagePercentage = ((networkStats.usedStorage / networkStats.totalStorage) * 100).toFixed(1)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="glass-card sticky top-4 mx-4 mt-4 p-4 z-50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HardDrive className="w-8 h-8 text-infra-cyan" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-infra-cyan to-infra-emerald bg-clip-text text-transparent">
              ZenNode
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 glass-card">
              <Activity className="w-5 h-5 text-infra-emerald" />
              <span className="text-sm">Network Online</span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 py-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Server className="w-6 h-6 text-infra-cyan" />
              <div>
                <p className="text-gray-400 text-sm">Active Nodes</p>
                <p className="text-2xl font-bold">{networkStats.activeNodes}</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <HardDrive className="w-6 h-6 text-infra-teal" />
              <div>
                <p className="text-gray-400 text-sm">Total Storage</p>
                <p className="text-2xl font-bold">{(networkStats.totalStorage / 1024).toFixed(1)} PB</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-infra-emerald" />
              <div>
                <p className="text-gray-400 text-sm">Storage Used</p>
                <p className="text-2xl font-bold">{storagePercentage}%</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-infra-purple" />
              <div>
                <p className="text-gray-400 text-sm">Network Uptime</p>
                <p className="text-2xl font-bold">{networkStats.networkUptime}%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 pb-12 space-y-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <NodeGrid nodes={nodes} />
          </div>
          <div className="space-y-6">
            <StorageMetrics stats={networkStats} />
            <NetworkHealth />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default App
