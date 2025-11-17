import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from './ProductCard';

export interface SaleTransaction {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  costPrice: number; // Cost to business
  profit: number;
  customerName: string;
  customerEmail: string;
  timestamp: Date;
  paymentMethod: 'STK_PUSH' | 'CASH' | 'CARD';
  status: 'completed' | 'pending' | 'refunded';
}

export interface DailySales {
  date: string;
  totalSales: number;
  totalProfit: number;
  totalCost: number;
  totalOrders: number;
  totalItems: number;
  transactions: SaleTransaction[];
}

export interface InventoryItem {
  productId: string;
  productName: string;
  currentStock: number;
  initialStock: number;
  costPrice: number;
  sellingPrice: number;
  totalSold: number;
  totalRevenue: number;
  totalProfit: number;
  restockDate?: Date;
  lowStockThreshold: number;
}

interface SalesContextProps {
  transactions: SaleTransaction[];
  dailySales: DailySales[];
  inventory: InventoryItem[];
  addSaleTransaction: (transaction: Omit<SaleTransaction, 'id' | 'timestamp' | 'profit'>) => void;
  getDailySales: (date: string) => DailySales | null;
  getProductSales: (productId: string) => SaleTransaction[];
  updateInventory: (productId: string, stockChange: number) => void;
  getTotalProfit: (startDate?: Date, endDate?: Date) => number;
  getTotalRevenue: (startDate?: Date, endDate?: Date) => number;
  getLowStockProducts: () => InventoryItem[];
  getTopSellingProducts: (limit?: number) => InventoryItem[];
}

const SalesContext = createContext<SalesContextProps | undefined>(undefined);

export const useSales = () => {
  const context = useContext(SalesContext);
  if (!context) {
    throw new Error('useSales must be used within a SalesProvider');
  }
  return context;
};

// Mock cost prices for products (usually 60-70% of selling price)
const mockCostPrices: Record<string, number> = {
  '1': 2100, // Elegant Summer Dress
  '2': 3120, // Professional Blazer
  '3': 1680, // Classic Polo Shirt
  '4': 2700, // Casual Denim Jacket
  '5': 4080, // Designer High Heels
  '6': 1920, // Comfortable Flats
  '7': 4500, // Premium Sneakers
  '8': 3300, // Formal Leather Shoes
  '9': 2520, // Gold Statement Necklace
  '10': 7500, // Luxury Watch
  '11': 5340, // Designer Handbag
  '12': 1260, // Leather Belt
  '13': 9480, // Classic Swiss Watch
  '14': 5340, // Silver Sport Watch
  '15': 5700, // Smart Fitness Watch
  '16': 13500, // Vintage Gold Watch
  '17': 3360, // Gold Chain Bracelet
  '18': 11340, // Diamond Tennis Bracelet
  '19': 1680, // Leather Bracelet Set
  '20': 2520, // Sterling Silver Bracelet
  '21': 4080, // Charm Bracelet Collection
};

const mockInventoryData: InventoryItem[] = [
  { productId: '1', productName: 'Elegant Summer Dress', currentStock: 25, initialStock: 50, costPrice: 2100, sellingPrice: 3500, totalSold: 12, totalRevenue: 42000, totalProfit: 16800, lowStockThreshold: 10 },
  { productId: '2', productName: 'Professional Blazer', currentStock: 18, initialStock: 30, costPrice: 3120, sellingPrice: 5200, totalSold: 8, totalRevenue: 41600, totalProfit: 16640, lowStockThreshold: 5 },
  { productId: '3', productName: 'Classic Polo Shirt', currentStock: 35, initialStock: 60, costPrice: 1680, sellingPrice: 2800, totalSold: 15, totalRevenue: 42000, totalProfit: 16800, lowStockThreshold: 15 },
  { productId: '4', productName: 'Casual Denim Jacket', currentStock: 22, initialStock: 40, costPrice: 2700, sellingPrice: 4500, totalSold: 9, totalRevenue: 40500, totalProfit: 16200, lowStockThreshold: 8 },
  { productId: '5', productName: 'Designer High Heels', currentStock: 12, initialStock: 25, costPrice: 4080, sellingPrice: 6800, totalSold: 7, totalRevenue: 47600, totalProfit: 19040, lowStockThreshold: 5 },
  { productId: '6', productName: 'Comfortable Flats', currentStock: 0, initialStock: 20, costPrice: 1920, sellingPrice: 3200, totalSold: 20, totalRevenue: 64000, totalProfit: 25600, lowStockThreshold: 8 },
  { productId: '7', productName: 'Premium Sneakers', currentStock: 28, initialStock: 45, costPrice: 4500, sellingPrice: 7500, totalSold: 11, totalRevenue: 82500, totalProfit: 33000, lowStockThreshold: 10 },
  { productId: '8', productName: 'Formal Leather Shoes', currentStock: 33, initialStock: 50, costPrice: 3300, sellingPrice: 5500, totalSold: 6, totalRevenue: 33000, totalProfit: 13200, lowStockThreshold: 12 },
  { productId: '9', productName: 'Gold Statement Necklace', currentStock: 15, initialStock: 30, costPrice: 2520, sellingPrice: 4200, totalSold: 10, totalRevenue: 42000, totalProfit: 16800, lowStockThreshold: 5 },
  { productId: '10', productName: 'Luxury Watch', currentStock: 8, initialStock: 15, costPrice: 7500, sellingPrice: 12500, totalSold: 4, totalRevenue: 50000, totalProfit: 20000, lowStockThreshold: 3 },
  { productId: '11', productName: 'Designer Handbag', currentStock: 14, initialStock: 25, costPrice: 5340, sellingPrice: 8900, totalSold: 7, totalRevenue: 62300, totalProfit: 24920, lowStockThreshold: 6 },
  { productId: '12', productName: 'Leather Belt', currentStock: 42, initialStock: 60, costPrice: 1260, sellingPrice: 2100, totalSold: 13, totalRevenue: 27300, totalProfit: 10920, lowStockThreshold: 20 },
  
  // New Watches
  { productId: '13', productName: 'Classic Swiss Watch', currentStock: 12, initialStock: 20, costPrice: 9480, sellingPrice: 15800, totalSold: 3, totalRevenue: 47400, totalProfit: 18960, lowStockThreshold: 5 },
  { productId: '14', productName: 'Silver Sport Watch', currentStock: 18, initialStock: 30, costPrice: 5340, sellingPrice: 8900, totalSold: 5, totalRevenue: 44500, totalProfit: 17800, lowStockThreshold: 8 },
  { productId: '15', productName: 'Smart Fitness Watch', currentStock: 22, initialStock: 35, costPrice: 5700, sellingPrice: 9500, totalSold: 8, totalRevenue: 76000, totalProfit: 30400, lowStockThreshold: 10 },
  { productId: '16', productName: 'Vintage Gold Watch', currentStock: 6, initialStock: 10, costPrice: 13500, sellingPrice: 22500, totalSold: 2, totalRevenue: 45000, totalProfit: 18000, lowStockThreshold: 3 },
  
  // New Bracelets
  { productId: '17', productName: 'Gold Chain Bracelet', currentStock: 25, initialStock: 40, costPrice: 3360, sellingPrice: 5600, totalSold: 9, totalRevenue: 50400, totalProfit: 20160, lowStockThreshold: 12 },
  { productId: '18', productName: 'Diamond Tennis Bracelet', currentStock: 8, initialStock: 12, costPrice: 11340, sellingPrice: 18900, totalSold: 2, totalRevenue: 37800, totalProfit: 15120, lowStockThreshold: 4 },
  { productId: '19', productName: 'Leather Bracelet Set', currentStock: 30, initialStock: 50, costPrice: 1680, sellingPrice: 2800, totalSold: 12, totalRevenue: 33600, totalProfit: 13440, lowStockThreshold: 15 },
  { productId: '20', productName: 'Sterling Silver Bracelet', currentStock: 16, initialStock: 25, costPrice: 2520, sellingPrice: 4200, totalSold: 6, totalRevenue: 25200, totalProfit: 10080, lowStockThreshold: 8 },
  { productId: '21', productName: 'Charm Bracelet Collection', currentStock: 20, initialStock: 30, costPrice: 4080, sellingPrice: 6800, totalSold: 7, totalRevenue: 47600, totalProfit: 19040, lowStockThreshold: 10 },
];

// Mock transactions for the last few days
const generateMockTransactions = (): SaleTransaction[] => {
  const transactions: SaleTransaction[] = [];
  const today = new Date();
  
  // Generate transactions for the last 7 days
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Generate 2-8 transactions per day
    const transactionsPerDay = Math.floor(Math.random() * 7) + 2;
    
    for (let j = 0; j < transactionsPerDay; j++) {
      const productId = (Math.floor(Math.random() * 21) + 1).toString();
      const quantity = Math.floor(Math.random() * 3) + 1;
      const costPrice = mockCostPrices[productId] || 1000;
      const unitPrice = costPrice * (1.4 + Math.random() * 0.6); // 40-100% markup
      const totalAmount = unitPrice * quantity;
      const profit = (unitPrice - costPrice) * quantity;
      
      const transactionTime = new Date(date);
      transactionTime.setHours(Math.floor(Math.random() * 12) + 8); // 8 AM to 8 PM
      transactionTime.setMinutes(Math.floor(Math.random() * 60));
      
      transactions.push({
        id: `TXN-${Date.now()}-${j}-${i}`,
        orderId: `ORD-${Date.now()}-${j}-${i}`,
        productId,
        productName: mockInventoryData.find(item => item.productId === productId)?.productName || 'Unknown Product',
        quantity,
        unitPrice: Math.round(unitPrice),
        totalAmount: Math.round(totalAmount),
        costPrice,
        profit: Math.round(profit),
        customerName: `Customer ${Math.floor(Math.random() * 1000)}`,
        customerEmail: `customer${Math.floor(Math.random() * 1000)}@example.com`,
        timestamp: transactionTime,
        paymentMethod: ['STK_PUSH', 'CASH', 'CARD'][Math.floor(Math.random() * 3)] as 'STK_PUSH' | 'CASH' | 'CARD',
        status: 'completed'
      });
    }
  }
  
  return transactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

export const SalesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<SaleTransaction[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventoryData);

  useEffect(() => {
    // Load mock data on initialization
    const mockTransactions = generateMockTransactions();
    setTransactions(mockTransactions);
  }, []);

  const addSaleTransaction = (transactionData: Omit<SaleTransaction, 'id' | 'timestamp' | 'profit'>) => {
    const profit = (transactionData.unitPrice - transactionData.costPrice) * transactionData.quantity;
    
    const transaction: SaleTransaction = {
      ...transactionData,
      id: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      profit: Math.round(profit)
    };

    setTransactions(prev => [transaction, ...prev]);
    
    // Update inventory
    updateInventory(transactionData.productId, -transactionData.quantity);
  };

  const updateInventory = (productId: string, stockChange: number) => {
    setInventory(prev => prev.map(item => {
      if (item.productId === productId) {
        const newStock = Math.max(0, item.currentStock + stockChange);
        const newTotalSold = stockChange < 0 ? item.totalSold + Math.abs(stockChange) : item.totalSold;
        const newRevenue = stockChange < 0 ? item.totalRevenue + (Math.abs(stockChange) * item.sellingPrice) : item.totalRevenue;
        const newProfit = stockChange < 0 ? item.totalProfit + (Math.abs(stockChange) * (item.sellingPrice - item.costPrice)) : item.totalProfit;
        
        return {
          ...item,
          currentStock: newStock,
          totalSold: newTotalSold,
          totalRevenue: newRevenue,
          totalProfit: newProfit
        };
      }
      return item;
    }));
  };

  const getDailySales = (date: string): DailySales | null => {
    const dayTransactions = transactions.filter(t => 
      t.timestamp.toDateString() === new Date(date).toDateString()
    );

    if (dayTransactions.length === 0) return null;

    const totalSales = dayTransactions.reduce((sum, t) => sum + t.totalAmount, 0);
    const totalProfit = dayTransactions.reduce((sum, t) => sum + t.profit, 0);
    const totalCost = dayTransactions.reduce((sum, t) => sum + (t.costPrice * t.quantity), 0);
    const totalItems = dayTransactions.reduce((sum, t) => sum + t.quantity, 0);

    return {
      date,
      totalSales,
      totalProfit,
      totalCost,
      totalOrders: dayTransactions.length,
      totalItems,
      transactions: dayTransactions
    };
  };

  const dailySales: DailySales[] = [];
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toDateString();
  });

  last7Days.forEach(date => {
    const dayData = getDailySales(date);
    if (dayData) {
      dailySales.push(dayData);
    }
  });

  const getProductSales = (productId: string) => {
    return transactions.filter(t => t.productId === productId);
  };

  const getTotalProfit = (startDate?: Date, endDate?: Date) => {
    let filteredTransactions = transactions;
    
    if (startDate || endDate) {
      filteredTransactions = transactions.filter(t => {
        const transactionDate = t.timestamp;
        if (startDate && transactionDate < startDate) return false;
        if (endDate && transactionDate > endDate) return false;
        return true;
      });
    }
    
    return filteredTransactions.reduce((sum, t) => sum + t.profit, 0);
  };

  const getTotalRevenue = (startDate?: Date, endDate?: Date) => {
    let filteredTransactions = transactions;
    
    if (startDate || endDate) {
      filteredTransactions = transactions.filter(t => {
        const transactionDate = t.timestamp;
        if (startDate && transactionDate < startDate) return false;
        if (endDate && transactionDate > endDate) return false;
        return true;
      });
    }
    
    return filteredTransactions.reduce((sum, t) => sum + t.totalAmount, 0);
  };

  const getLowStockProducts = () => {
    return inventory.filter(item => item.currentStock <= item.lowStockThreshold);
  };

  const getTopSellingProducts = (limit = 5) => {
    return [...inventory]
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, limit);
  };

  return (
    <SalesContext.Provider value={{
      transactions,
      dailySales,
      inventory,
      addSaleTransaction,
      getDailySales,
      getProductSales,
      updateInventory,
      getTotalProfit,
      getTotalRevenue,
      getLowStockProducts,
      getTopSellingProducts
    }}>
      {children}
    </SalesContext.Provider>
  );
};