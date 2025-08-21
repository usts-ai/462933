import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { IoWalletOutline, IoStatsChartOutline, IoCardOutline, IoCashOutline, IoAlertCircleOutline, IoShieldCheckmarkOutline } from 'react-icons/io5';
import StatsCard from '../components/StatsCard';
import ChartCard from '../components/ChartCard';
import TransactionsTable from '../components/TransactionsTable';
import PaymentCards from '../components/PaymentCards';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { transactionData, chartData, statsData, cardData, securityAlerts } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile && !isSidebarOpen) {
        setIsSidebarOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    
    // Simuler un chargement des données
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(loadingTimer);
    };
  }, [isSidebarOpen]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 300, damping: 20 }
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white">
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-[#002D62] rounded-full p-3 shadow-lg mb-4">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 1L1 7L12 13L23 7L12 1Z" fill="#FFFFFF"/>
              <path d="M1 17L12 23L23 17M1 12L12 18L23 12" stroke="#FFFFFF" strokeWidth="2"/>
            </svg>
          </div>
          <motion.h1 
            className="text-2xl font-bold text-[#002D62] mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            PayFlow
          </motion.h1>
          <motion.div
            className="w-12 h-1 bg-blue-500 mb-4"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          />
          <motion.div 
            className="w-8 h-8 border-4 border-[#002D62] border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          />
          <motion.p 
            className="mt-4 text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Chargement du tableau de bord...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isMobile={isMobile} toggleSidebar={toggleSidebar} />
      
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen && !isMobile ? 'ml-60' : 'ml-0'}`}>
        <Header toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="container mx-auto"
          >
            {/* Welcome section */}
            <motion.div 
              className="mb-8"
              variants={itemVariants}
            >
              <h1 className="text-2xl font-bold text-[#002D62]">Bonjour, Admin! 👋</h1>
              <p className="text-gray-600">Voici un aperçu de votre activité financière</p>
            </motion.div>
            
            {/* Stats Row */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
              variants={itemVariants}
            >
              <StatsCard 
                title={statsData.balance.title} 
                value={statsData.balance.value} 
                unit={statsData.balance.unit} 
                icon={<IoWalletOutline size={20} className="text-blue-500" />}
                change={statsData.balance.change} 
                color="border-blue-500" 
                delay={0.1}
              />
              <StatsCard 
                title={statsData.income.title} 
                value={statsData.income.value} 
                unit={statsData.income.unit} 
                icon={<IoCashOutline size={20} className="text-green-500" />}
                change={statsData.income.change} 
                color="border-green-500" 
                delay={0.2}
              />
              <StatsCard 
                title={statsData.expenses.title} 
                value={statsData.expenses.value} 
                unit={statsData.expenses.unit} 
                icon={<IoCardOutline size={20} className="text-red-500" />}
                change={statsData.expenses.change} 
                color="border-red-500" 
                delay={0.3}
              />
              <StatsCard 
                title={statsData.transactions.title} 
                value={statsData.transactions.value} 
                icon={<IoStatsChartOutline size={20} className="text-purple-500" />}
                change={statsData.transactions.change} 
                color="border-purple-500" 
                delay={0.4}
              />
            </motion.div>
            
            {/* Charts Row */}
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6"
              variants={itemVariants}
            >
              <div className="lg:col-span-2">
                <ChartCard 
                  title="Aperçu financier" 
                  subtitle="Revenus et dépenses des 8 derniers mois"
                  type="line" 
                  data={chartData.monthly}
                  height="300px"
                  delay={0.2}
                />
              </div>
              <div>
                <ChartCard 
                  title="Activité de la semaine" 
                  subtitle="Nombre de transactions par jour"
                  type="bar" 
                  data={chartData.transactionTypes}
                  height="300px"
                  delay={0.3}
                />
              </div>
            </motion.div>
            
            {/* Cards and Transactions Row */}
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6"
              variants={itemVariants}
            >
              <div className="lg:col-span-2">
                <TransactionsTable 
                  transactions={transactionData.recent as any} 
                  title="Transactions récentes"
                  delay={0.3}
                />
              </div>
              <div>
                <PaymentCards 
                  cards={cardData as any}
                  delay={0.4}
                />
              </div>
            </motion.div>
            
            {/* Security Alerts */}
            <motion.div
              variants={itemVariants}
              className="mb-10"
            >
              <div className="bg-white rounded-xl shadow-md p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[#002D62]">Alertes de sécurité</h3>
                  <button className="text-sm font-medium text-[#002D62] hover:text-blue-700 transition-colors">
                    Voir toutes les alertes
                  </button>
                </div>
                
                <div className="space-y-3">
                  {securityAlerts.map((alert, index) => (
                    <motion.div
                      key={alert.id}
                      className={`p-4 rounded-lg border-l-4 ${
                        alert.type === 'warning' ? 'bg-yellow-50 border-yellow-500' : 
                        alert.type === 'danger' ? 'bg-red-50 border-red-500' : 'bg-blue-50 border-blue-500'
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + (index * 0.1) }}
                    >
                      <div className="flex items-start">
                        <div className={`rounded-full p-2 mr-3 ${
                          alert.type === 'warning' ? 'bg-yellow-100 text-yellow-600' : 
                          alert.type === 'danger' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                          {alert.type === 'warning' ? <IoAlertCircleOutline size={18} /> : 
                           alert.type === 'danger' ? <IoAlertCircleOutline size={18} /> : 
                           <IoShieldCheckmarkOutline size={18} />}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{alert.message}</h4>
                          <div className="flex justify-between items-center mt-1">
                            <p className="text-sm text-gray-500">{alert.details}</p>
                            <span className="text-xs text-gray-400">{alert.time}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
