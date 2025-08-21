import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoAddOutline, IoEllipsisVertical } from 'react-icons/io5';

interface Card {
  id: string;
  type: 'visa' | 'mastercard' | 'amex';
  number: string;
  holder: string;
  expiry: string;
  background: string;
}

interface PaymentCardsProps {
  cards: Card[];
  delay?: number;
}

const PaymentCards: React.FC<PaymentCardsProps> = ({ cards, delay = 0.3 }) => {
  const [activeCard, setActiveCard] = useState(0);
  const [showCardMenu, setShowCardMenu] = useState<string | null>(null);

  const getCardLogo = (type: string) => {
    switch (type) {
      case 'visa':
        return (
          <div className="text-white text-xl font-bold italic">VISA</div>
        );
      case 'mastercard':
        return (
          <div className="flex">
            <div className="w-8 h-8 bg-red-500 rounded-full opacity-85 mr-[-10px]"></div>
            <div className="w-8 h-8 bg-yellow-400 rounded-full opacity-85"></div>
          </div>
        );
      case 'amex':
        return (
          <div className="text-white font-bold text-sm">
            AMERICAN<br />EXPRESS
          </div>
        );
      default:
        return null;
    }
  };

  const formatCardNumber = (number: string) => {
    return number.match(/.{1,4}/g)?.join(' ') || number;
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-5 h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        boxShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.2)",
        transition: { duration: 0.2 }
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-[#002D62]">Moyens de paiement</h3>
        <button 
          className="flex items-center text-sm font-medium text-[#002D62] hover:text-blue-700 transition-colors"
        >
          <IoAddOutline size={20} className="mr-1" /> Ajouter
        </button>
      </div>
      
      <div className="flex flex-col flex-grow">
        <div className="relative h-56 mb-6">
          <AnimatePresence mode="wait">
            {cards.map((card, index) => (
              index === activeCard && (
                <motion.div 
                  key={card.id}
                  className={`absolute w-full h-full rounded-2xl p-6 flex flex-col justify-between shadow-lg overflow-hidden ${card.background}`}
                  initial={{ opacity: 0, scale: 0.9, rotateY: -90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Card pattern overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 right-0 h-32 bg-white bg-opacity-10 transform rotate-45 translate-y-[-50%] translate-x-[-25%]"></div>
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full translate-x-[25%] translate-y-[25%]"></div>
                  </div>
                  
                  <div className="flex justify-between items-start relative z-10">
                    <div className="text-white text-lg font-medium">PayFlow</div>
                    {getCardLogo(card.type)}
                  </div>
                  
                  <div className="text-white font-mono text-xl tracking-wider mb-4 relative z-10">
                    {formatCardNumber(card.number)}
                  </div>
                  
                  <div className="flex justify-between items-end relative z-10">
                    <div>
                      <div className="text-white text-xs opacity-80 mb-1">Titulaire</div>
                      <div className="text-white font-medium uppercase">{card.holder}</div>
                    </div>
                    <div>
                      <div className="text-white text-xs opacity-80 mb-1">Expire le</div>
                      <div className="text-white font-medium">{card.expiry}</div>
                    </div>
                    <button 
                      className="absolute top-2 right-0 text-white p-1 hover:bg-white hover:bg-opacity-10 rounded-full transition-colors"
                      onClick={() => setShowCardMenu(showCardMenu === card.id ? null : card.id)}
                    >
                      <IoEllipsisVertical size={18} />
                    </button>
                    
                    {/* Card Menu */}
                    {showCardMenu === card.id && (
                      <motion.div 
                        className="absolute top-8 right-0 bg-white rounded-md shadow-lg py-1 z-50 w-40"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                          Voir les détails
                        </button>
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                          Bloquer la carte
                        </button>
                        <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-gray-100 transition-colors">
                          Supprimer
                        </button>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
        
        {/* Card Selector */}
        <div className="flex justify-center space-x-2">
          {cards.map((_, index) => (
            <button 
              key={index}
              className={`w-2 h-2 rounded-full transition-all ${activeCard === index ? 'bg-[#002D62] w-6' : 'bg-gray-300'}`}
              onClick={() => setActiveCard(index)}
              aria-label={`Carte ${index + 1}`}
            />
          ))}
        </div>
        
        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2">
          <motion.button 
            className="flex flex-col items-center justify-center p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="mb-2 bg-blue-500 text-white p-2 rounded-full">💸</span>
            <span className="text-xs font-medium text-blue-800">Payer</span>
          </motion.button>
          
          <motion.button 
            className="flex flex-col items-center justify-center p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="mb-2 bg-green-500 text-white p-2 rounded-full">🔄</span>
            <span className="text-xs font-medium text-green-800">Transférer</span>
          </motion.button>
          
          <motion.button 
            className="flex flex-col items-center justify-center p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors col-span-2 sm:col-span-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="mb-2 bg-purple-500 text-white p-2 rounded-full">📊</span>
            <span className="text-xs font-medium text-purple-800">Analyser</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PaymentCards;
