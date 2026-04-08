import { createContext, useContext, useState } from 'react';
import { generateInvoiceNumber, generateRefNumber, formatDateTime } from '../utils/formatPrice';

const PurchaseContext = createContext(null);

export const usePurchase = () => {
  const ctx = useContext(PurchaseContext);
  if (!ctx) throw new Error('usePurchase must be used within PurchaseProvider');
  return ctx;
};

export const PurchaseProvider = ({ children }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedDataSize, setSelectedDataSize] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [customerData, setCustomerData] = useState({ name: '', email: '', whatsapp: '' });
  const [selectedPayment, setSelectedPayment] = useState('saldo');
  const [invoice, setInvoice] = useState(null);

  const SERVICE_FEE = 500;

  const getTotalPrice = () => {
    if (!selectedProduct) return 0;
    const base = selectedProduct.price +
      (selectedDataSize - selectedProduct.dataSizes[0]) * selectedProduct.pricePerGB +
      (selectedDuration - selectedProduct.durations[0]) * selectedProduct.pricePerDay;
    return Math.max(base, selectedProduct.price);
  };

  const confirmPurchase = () => {
    const { date, time } = formatDateTime();
    setInvoice({
      number: generateInvoiceNumber(),
      ref: generateRefNumber(),
      date,
      time,
      product: selectedProduct,
      dataSize: selectedDataSize,
      duration: selectedDuration,
      customer: customerData,
      payment: selectedPayment,
      amount: getTotalPrice(),
      serviceFee: SERVICE_FEE,
      total: getTotalPrice() + SERVICE_FEE,
    });
  };

  const resetPurchase = () => {
    setSelectedProduct(null);
    setSelectedDataSize(null);
    setSelectedDuration(null);
    setCustomerData({ name: '', email: '', whatsapp: '' });
    setSelectedPayment('saldo');
    setInvoice(null);
  };

  return (
    <PurchaseContext.Provider value={{
      selectedProduct, setSelectedProduct,
      selectedDataSize, setSelectedDataSize,
      selectedDuration, setSelectedDuration,
      customerData, setCustomerData,
      selectedPayment, setSelectedPayment,
      invoice,
      SERVICE_FEE,
      getTotalPrice,
      confirmPurchase,
      resetPurchase,
    }}>
      {children}
    </PurchaseContext.Provider>
  );
};
