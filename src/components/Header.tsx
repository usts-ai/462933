import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  IoNotificationsOutline, IoSearchOutline, IoMenuOutline,
  IoCloseOutline, IoPersonOutline, IoChevronDownOutline
} from 'react-icons/io5';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const searchVariants = {
    hidden: { width: '40px', borderColor: 'transparent' },
    visible: { width: '100%', borderColor: '#e2e8f0', transition: { duration: 0.3 } }
  };

  const notificationCount = 3;
  
  return (
    <header className="bg-white shadow-sm px-4 py-3 flex items-center justify-between z-30 relative">
      <div className="flex items-center">
        <button 
          className="mr-4 lg:hidden rounded-full p-2 hover:bg-gray-100 transition-colors"
          onClick={toggleSidebar}
        >
          <IoMenuOutline size={24} className="text-[#002D62]" />
        </button>
        <h1 className="font-semibold text-xl hidden sm:block text-[#002D62]">Tableau de bord</h1>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* Search */}
        <motion.div 
          className={`relative ${isSearchActive ? 'flex-grow md:w-64' : ''}`}
          initial="hidden"
          animate={isSearchActive ? 'visible' : 'hidden'}
          variants={searchVariants}
        >
          <div className="relative flex items-center">
            {isSearchActive ? (
              <>
                <input 
                  type="text"
                  placeholder="Rechercher..."
                  className="w-full border border-gray-300 rounded-full pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                />
                <IoSearchOutline size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <button 
                  onClick={() => setIsSearchActive(false)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  <IoCloseOutline size={18} />
                </button>
              </>
            ) : (
              <button 
                onClick={() => setIsSearchActive(true)} 
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <IoSearchOutline size={20} className="text-gray-600" />
              </button>
            )}
          </div>
        </motion.div>
        
        {/* Notifications */}
        <div className="relative">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <IoNotificationsOutline size={20} className="text-gray-600" />
            {notificationCount > 0 && (
              <motion.span 
                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                {notificationCount}
              </motion.span>
            )}
          </button>
        </div>
        
        {/* Profile */}
        <div className="relative">
          <button 
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center text-white">
              <IoPersonOutline size={16} />
            </div>
            <span className="hidden md:block text-sm font-medium">Admin</span>
            <IoChevronDownOutline size={14} className="hidden md:block" />
          </button>
          
          {isProfileMenuOpen && (
            <motion.div 
              className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <a href="#profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mon profil</a>
              <a href="#settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Paramètres</a>
              <div className="border-t border-gray-200 my-1"></div>
              <a href="#logout" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Déconnexion</a>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
