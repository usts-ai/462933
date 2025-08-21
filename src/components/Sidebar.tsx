import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  IoHomeOutline, IoWalletOutline, IoStatsChartOutline, 
  IoSettingsOutline, IoNotificationsOutline, IoHelpCircleOutline,
  IoMenu, IoClose, IoChevronDown, IoChevronForward
} from 'react-icons/io5';

interface SidebarProps {
  isMobile: boolean;
  toggleSidebar?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, toggleSidebar }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeItem, setActiveItem] = useState('dashboard');
  
  const sidebarVariants = {
    expanded: { width: '240px', transition: { duration: 0.3 } },
    collapsed: { width: isMobile ? '0px' : '70px', transition: { duration: 0.3 } },
  };

  const menuItems = [
    { id: 'dashboard', name: 'Tableau de bord', icon: <IoHomeOutline size={22} /> },
    { id: 'payments', name: 'Paiements', icon: <IoWalletOutline size={22} />, 
      subItems: ['Transactions', 'Virements', 'Cartes'] },
    { id: 'analytics', name: 'Analyses', icon: <IoStatsChartOutline size={22} /> },
    { id: 'settings', name: 'Paramètres', icon: <IoSettingsOutline size={22} /> },
    { id: 'notifications', name: 'Notifications', icon: <IoNotificationsOutline size={22} /> },
    { id: 'help', name: 'Aide', icon: <IoHelpCircleOutline size={22} /> },
  ];

  const [expandedSubmenu, setExpandedSubmenu] = useState<string | null>(null);

  const toggleSubmenu = (id: string) => {
    if (expandedSubmenu === id) {
      setExpandedSubmenu(null);
    } else {
      setExpandedSubmenu(id);
    }
  };

  return (
    <motion.div 
      className={`fixed left-0 top-0 h-full bg-[#002D62] text-white z-40 shadow-lg
                ${isMobile && !isExpanded ? 'hidden' : 'flex'}`}
      variants={sidebarVariants}
      initial={isMobile ? 'collapsed' : 'expanded'}
      animate={isExpanded || (!isMobile && !isExpanded) ? 'expanded' : 'collapsed'}
    >
      <div className="flex flex-col h-full w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-blue-800">
          <motion.div 
            initial={false} 
            animate={{ opacity: isExpanded ? 1 : 0 }}
            className="flex items-center gap-2"
          >
            <div className="bg-white rounded-full p-1 shadow-md">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 1L1 7L12 13L23 7L12 1Z" fill="#002D62"/>
                <path d="M1 17L12 23L23 17M1 12L12 18L23 12" stroke="#002D62" strokeWidth="2"/>
              </svg>
            </div>
            {(isExpanded || !isMobile) && (
              <motion.h1 
                className="font-bold text-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                PayFlow
              </motion.h1>
            )}
          </motion.div>
          
          <button 
            onClick={() => isMobile ? toggleSidebar?.() : setIsExpanded(!isExpanded)} 
            className="p-1 hover:bg-blue-800 rounded-md transition-colors"
          >
            {isMobile ? <IoClose size={22} /> : isExpanded ? <IoClose size={22} /> : <IoMenu size={22} />}
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col py-4 flex-1 overflow-y-auto">
          {menuItems.map((item) => (
            <div key={item.id} className="mb-1">
              <button
                onClick={() => {
                  setActiveItem(item.id);
                  if (item.subItems) {
                    toggleSubmenu(item.id);
                  }
                }}
                className={`flex items-center w-full px-4 py-3 hover:bg-blue-800 transition-colors
                          ${activeItem === item.id ? 'bg-blue-800' : ''}`}
              >
                <div className="min-w-[24px] flex justify-center">
                  {item.icon}
                </div>
                {(isExpanded || !isMobile) && (
                  <motion.div 
                    className="flex flex-1 items-center justify-between ml-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <span>{item.name}</span>
                    {item.subItems && (
                      <span className="ml-2">
                        {expandedSubmenu === item.id ? 
                          <IoChevronDown size={16} /> : 
                          <IoChevronForward size={16} />
                        }
                      </span>
                    )}
                  </motion.div>
                )}
              </button>

              {/* Submenu */}
              {item.subItems && expandedSubmenu === item.id && (isExpanded || !isMobile) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  {item.subItems.map((subItem) => (
                    <button
                      key={subItem}
                      onClick={() => setActiveItem(`${item.id}-${subItem}`)}
                      className={`flex items-center w-full px-4 py-2 pl-12 hover:bg-blue-700 transition-colors
                                ${activeItem === `${item.id}-${subItem}` ? 'bg-blue-700 text-blue-200' : ''}`}
                    >
                      <span>{subItem}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* User Profile */}
        <div className="mt-auto border-t border-blue-800 p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold">
              A
            </div>
            {(isExpanded || !isMobile) && (
              <motion.div 
                className="ml-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <p className="font-medium text-sm">Admin</p>
                <p className="text-xs text-blue-300">admin@payflow.fr</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
