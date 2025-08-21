import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoChevronDownOutline, IoChevronUpOutline, IoEllipsisHorizontal } from 'react-icons/io5';

interface Transaction {
  id: string;
  date: string;
  name: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  type: 'card' | 'mobile' | 'wallet' | 'bank';
}

interface TransactionsTableProps {
  transactions: Transaction[];
  title?: string;
  delay?: number;
}

const TransactionsTable: React.FC<TransactionsTableProps> = ({ 
  transactions, 
  title = "Transactions récentes", 
  delay = 0.2 
}) => {
  const [sortField, setSortField] = useState<keyof Transaction | null>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [visibleRows, setVisibleRows] = useState(5);

  const handleSort = (field: keyof Transaction) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    if (sortField === null) return 0;

    let compareA = a[sortField];
    let compareB = b[sortField];
    
    if (sortField === 'amount') {
      compareA = a.amount;
      compareB = b.amount;
    }

    if (sortDirection === 'asc') {
      if (compareA < compareB) return -1;
      if (compareA > compareB) return 1;
      return 0;
    } else {
      if (compareA > compareB) return -1;
      if (compareA < compareB) return 1;
      return 0;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Terminé';
      case 'pending':
        return 'En attente';
      case 'failed':
        return 'Échoué';
      default:
        return status;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'card':
        return '💳';
      case 'mobile':
        return '📱';
      case 'wallet':
        return '👛';
      case 'bank':
        return '🏦';
      default:
        return '💰';
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-5 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        boxShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.2)",
        transition: { duration: 0.2 }
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-[#002D62]">{title}</h3>
        <button className="text-gray-500 hover:text-[#002D62] p-1 rounded-full hover:bg-gray-100 transition-colors">
          <IoEllipsisHorizontal size={18} />
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th 
                scope="col" 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#002D62] transition-colors"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center space-x-1">
                  <span>Date</span>
                  <span className="flex flex-col text-xs">
                    {sortField === 'date' && (
                      sortDirection === 'asc' ? <IoChevronUpOutline size={14} /> : <IoChevronDownOutline size={14} />
                    )}
                  </span>
                </div>
              </th>
              <th 
                scope="col" 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#002D62] transition-colors"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center space-x-1">
                  <span>Nom</span>
                  <span className="flex flex-col text-xs">
                    {sortField === 'name' && (
                      sortDirection === 'asc' ? <IoChevronUpOutline size={14} /> : <IoChevronDownOutline size={14} />
                    )}
                  </span>
                </div>
              </th>
              <th 
                scope="col" 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#002D62] transition-colors hidden sm:table-cell"
                onClick={() => handleSort('type')}
              >
                <div className="flex items-center space-x-1">
                  <span>Type</span>
                  <span className="flex flex-col text-xs">
                    {sortField === 'type' && (
                      sortDirection === 'asc' ? <IoChevronUpOutline size={14} /> : <IoChevronDownOutline size={14} />
                    )}
                  </span>
                </div>
              </th>
              <th 
                scope="col" 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#002D62] transition-colors"
                onClick={() => handleSort('amount')}
              >
                <div className="flex items-center space-x-1">
                  <span>Montant</span>
                  <span className="flex flex-col text-xs">
                    {sortField === 'amount' && (
                      sortDirection === 'asc' ? <IoChevronUpOutline size={14} /> : <IoChevronDownOutline size={14} />
                    )}
                  </span>
                </div>
              </th>
              <th 
                scope="col" 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#002D62] transition-colors hidden sm:table-cell"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center space-x-1">
                  <span>Statut</span>
                  <span className="flex flex-col text-xs">
                    {sortField === 'status' && (
                      sortDirection === 'asc' ? <IoChevronUpOutline size={14} /> : <IoChevronDownOutline size={14} />
                    )}
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedTransactions.slice(0, visibleRows).map((transaction, index) => (
              <motion.tr 
                key={transaction.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                whileHover={{ backgroundColor: "#f9fafb" }}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                  {transaction.date}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{transaction.name}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                  <span className="mr-1">{getTypeIcon(transaction.type)}</span>
                  <span className="capitalize">{transaction.type}</span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm">
                  <span className={`${transaction.amount < 0 ? 'text-red-600' : 'text-green-600'} font-medium`}>
                    {transaction.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                    {getStatusText(transaction.status)}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {transactions.length > visibleRows && (
        <div className="mt-4 text-center">
          <button 
            className="text-sm font-medium text-[#002D62] hover:text-blue-800"
            onClick={() => setVisibleRows(prev => prev + 5)}
          >
            Afficher plus de transactions
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default TransactionsTable;
