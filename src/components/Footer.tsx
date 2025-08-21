import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = [
    { title: 'Produits', items: ['Paiement en ligne', 'Mobile Money', 'Wallet', 'Cartes virtuelles', 'Solutions B2B'] },
    { title: 'Entreprise', items: ['À propos', 'Carrières', 'Partenaires', 'Blog', 'Actualités'] },
    { title: 'Ressources', items: ['Centre d\'aide', 'Documentation API', 'Statut système', 'Tarifs', 'Sécurité'] },
    { title: 'Légal', items: ['Mentions légales', 'Confidentialité', 'Conditions générales', 'Conformité', 'Cookies'] },
  ];

  return (
    <footer className="bg-[#002D62] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerLinks.map((section, index) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col"
            >
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <motion.li 
                    key={item}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <a href="#" className="text-blue-200 hover:text-white transition-colors text-sm">
                      {item}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-blue-800 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="bg-white rounded-full p-1 shadow-md mr-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 1L1 7L12 13L23 7L12 1Z" fill="#002D62"/>
                <path d="M1 17L12 23L23 17M1 12L12 18L23 12" stroke="#002D62" strokeWidth="2"/>
              </svg>
            </div>
            <span className="font-bold text-xl">PayFlow</span>
          </div>
          
          <div className="flex space-x-6">
            <motion.a 
              href="#" 
              className="hover:text-blue-300 transition-colors"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <span role="img" aria-label="twitter" className="text-2xl">🐦</span>
            </motion.a>
            <motion.a 
              href="#" 
              className="hover:text-blue-300 transition-colors"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <span role="img" aria-label="facebook" className="text-2xl">📘</span>
            </motion.a>
            <motion.a 
              href="#" 
              className="hover:text-blue-300 transition-colors"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <span role="img" aria-label="instagram" className="text-2xl">📸</span>
            </motion.a>
            <motion.a 
              href="#" 
              className="hover:text-blue-300 transition-colors"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <span role="img" aria-label="linkedin" className="text-2xl">🔗</span>
            </motion.a>
          </div>
        </div>
        
        <div className="text-center mt-8 text-sm text-blue-300">
          <p>&copy; {new Date().getFullYear()} PayFlow. Tous droits réservés.</p>
          <p className="mt-1">Une solution sécurisée et souveraine pour tous vos paiements électroniques.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
