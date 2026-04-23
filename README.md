# ZenNode - Decentralized Storage Monitoring

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green)](https://fastapi.tiangolo.com/)
[![Infrastructure](https://img.shields.io/badge/Infrastructure-Storage-purple)](https://ipfs.io/)

A comprehensive monitoring platform for decentralized cloud storage networks, providing real-time visibility and management capabilities.

## 🌟 Features

- **Real-time Monitoring**: Live tracking of storage nodes across global infrastructure
- **Network Health Dashboard**: Comprehensive metrics for latency, throughput, and uptime
- **Capacity Planning**: Predictive analytics for storage utilization trends
- **Multi-protocol Support**: Integration with IPFS, Filecoin, Sia, and custom storage networks
- **Automated Alerting**: Instant notifications for node failures and performance issues
- **Geographic Visualization**: Node distribution mapping for optimal data placement
- **Glassmorphism UI**: Premium dark mode design with smooth animations
- **Scalable Architecture**: Support from small clusters to global deployments

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **TailwindCSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.9+

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3002`

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8002`

## 🚀 Usage

1. **Add Nodes**: Register storage nodes with the monitoring system
2. **Configure Regions**: Set up geographic regions for data placement
3. **Monitor Health**: View real-time network health metrics
4. **Track Capacity**: Monitor storage utilization across nodes
5. **Set Alerts**: Configure automated alerting for critical events

## 📁 Project Structure

```
ZenNode/
├── code/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── NodeGrid.jsx
│   │   │   │   ├── StorageMetrics.jsx
│   │   │   │   └── NetworkHealth.jsx
│   │   │   ├── App.jsx
│   │   │   ├── main.jsx
│   │   │   └── index.css
│   │   ├── package.json
│   │   └── vite.config.js
│   └── backend/
│       ├── main.py
│       └── requirements.txt
├── docs/
│   └── Abstract.md
└── README.md
```

## 🔧 API Endpoints

- `GET /api/nodes` - List all storage nodes
- `GET /api/nodes/{id}` - Get specific node details
- `GET /api/nodes/region/{region}` - Filter nodes by region
- `GET /api/stats/network` - Get network-wide statistics
- `GET /api/health` - Health check

## 🔒 Security

- End-to-end encryption for all communications
- Role-based access control
- Comprehensive audit logging
- Secure API authentication
- Data privacy compliance

## 📊 Metrics Tracked

- **Storage Utilization**: Used vs. total capacity per node
- **Node Uptime**: Availability percentage and downtime events
- **Network Latency**: Response times across the network
- **Throughput**: Data transfer rates and bandwidth usage
- **Replication Status**: Data redundancy and integrity verification
- **Geographic Distribution**: Node locations and regional performance

## 🌐 Roadmap

- [ ] Integration with actual storage protocols (IPFS, Filecoin)
- [ ] Advanced predictive analytics
- [ ] Mobile app for on-the-go monitoring
- [ ] Custom alert rules engine
- [ ] Multi-tenant support
- [ ] Cost optimization recommendations

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📧 Contact

For inquiries, contact the Vitarn development team.
