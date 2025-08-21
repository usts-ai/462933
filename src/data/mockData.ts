export const transactionData = {
  recent: [
    { 
      id: 't1', 
      date: '21/08/2025', 
      name: 'Amazon France', 
      amount: -129.99, 
      status: 'completed',
      type: 'card'
    },
    { 
      id: 't2', 
      date: '20/08/2025', 
      name: 'Virement reçu - Entreprise ABC', 
      amount: 1250.00, 
      status: 'completed',
      type: 'bank'
    },
    { 
      id: 't3', 
      date: '19/08/2025', 
      name: 'Carrefour', 
      amount: -85.32, 
      status: 'completed',
      type: 'card'
    },
    { 
      id: 't4', 
      date: '18/08/2025', 
      name: 'Paiement mobile - Restaurant Le Bistro', 
      amount: -42.50, 
      status: 'completed',
      type: 'mobile'
    },
    { 
      id: 't5', 
      date: '17/08/2025', 
      name: 'Transfert vers wallet', 
      amount: -200.00, 
      status: 'completed',
      type: 'wallet'
    },
    { 
      id: 't6', 
      date: '16/08/2025', 
      name: 'SNCF', 
      amount: -78.00, 
      status: 'pending',
      type: 'card'
    },
    { 
      id: 't7', 
      date: '15/08/2025', 
      name: 'Retrait DAB', 
      amount: -60.00, 
      status: 'completed',
      type: 'card'
    },
    { 
      id: 't8', 
      date: '14/08/2025', 
      name: 'Salaire Entreprise XYZ', 
      amount: 2450.00, 
      status: 'completed',
      type: 'bank'
    },
    { 
      id: 't9', 
      date: '13/08/2025', 
      name: 'Netflix', 
      amount: -13.99, 
      status: 'completed',
      type: 'card'
    },
    { 
      id: 't10', 
      date: '12/08/2025', 
      name: 'Paiement rejeté - Boutique Mode', 
      amount: -149.90, 
      status: 'failed',
      type: 'card'
    }
  ]
};

export const chartData = {
  monthly: {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août'],
    datasets: [
      {
        label: 'Revenus',
        data: [3200, 2950, 3100, 3800, 3500, 3700, 4000, 4200],
        backgroundColor: 'rgba(66, 133, 244, 0.1)',
        borderColor: '#4285F4',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#4285F4',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: 'Dépenses',
        data: [2700, 2600, 2800, 3100, 2900, 3300, 3600, 3500],
        backgroundColor: 'rgba(234, 67, 53, 0.1)',
        borderColor: '#EA4335',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#EA4335',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      }
    ]
  },
  
  paymentMethods: {
    labels: ['Carte', 'Wallet', 'Mobile', 'Virement', 'Autre'],
    datasets: [
      {
        data: [45, 25, 20, 8, 2],
        backgroundColor: [
          '#4285F4',
          '#34A853',
          '#FBBC05',
          '#EA4335',
          '#5F6368'
        ],
        borderWidth: 2,
        borderColor: '#fff',
      }
    ]
  },

  transactionTypes: {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [
      {
        label: 'Nombre de transactions',
        data: [32, 45, 38, 41, 58, 63, 40],
        backgroundColor: 'rgba(52, 168, 83, 0.8)',
        borderRadius: 6,
        borderColor: 'rgba(52, 168, 83, 1)',
        borderWidth: 1,
      }
    ]
  }
};

export const statsData = {
  balance: {
    title: 'Solde actuel',
    value: 4285.75,
    unit: '€',
    change: { value: 3.2, isPositive: true },
    color: 'border-blue-500',
    icon: '💰'
  },
  income: {
    title: 'Revenus',
    value: 3700,
    unit: '€',
    change: { value: 5.8, isPositive: true },
    color: 'border-green-500',
    icon: '📈'
  },
  expenses: {
    title: 'Dépenses',
    value: 2470,
    unit: '€',
    change: { value: 2.5, isPositive: false },
    color: 'border-red-500',
    icon: '📉'
  },
  transactions: {
    title: 'Transactions',
    value: 156,
    change: { value: 8.4, isPositive: true },
    color: 'border-purple-500',
    icon: '🔄'
  }
};

export const cardData = [
  {
    id: 'card1',
    type: 'visa',
    number: '4539 **** **** 2156',
    holder: 'John Doe',
    expiry: '09/28',
    background: 'bg-gradient-to-r from-blue-600 to-blue-800'
  },
  {
    id: 'card2',
    type: 'mastercard',
    number: '5324 **** **** 9012',
    holder: 'John Doe',
    expiry: '04/26',
    background: 'bg-gradient-to-r from-purple-600 to-indigo-800'
  },
  {
    id: 'card3',
    type: 'amex',
    number: '3745 ****** 98761',
    holder: 'John Doe',
    expiry: '12/27',
    background: 'bg-gradient-to-r from-green-600 to-teal-700'
  }
];

export const securityAlerts = [
  {
    id: 'alert1',
    type: 'warning',
    message: 'Tentative de connexion détectée depuis un nouvel appareil',
    time: 'Il y a 3 heures',
    details: 'Localisation: Paris, France'
  },
  {
    id: 'alert2',
    type: 'info',
    message: 'Mise à jour de sécurité disponible',
    time: 'Il y a 1 jour',
    details: 'Recommandé: Activer l\'authentification à deux facteurs'
  },
  {
    id: 'alert3',
    type: 'danger',
    message: 'Transaction inhabituelle détectée',
    time: 'Il y a 2 jours',
    details: 'Montant: 890€ - Marchand: Tech Electronics Ltd'
  }
];
