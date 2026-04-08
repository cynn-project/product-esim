export const formatPrice = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatPriceShort = (amount) => {
  return `Rp${new Intl.NumberFormat('id-ID').format(amount)}`;
};

export const generateInvoiceNumber = () => {
  const num = Math.floor(Math.random() * 100000000).toString().padStart(11, '0');
  return `INV-${num}`;
};

export const generateRefNumber = () => {
  return Math.floor(Math.random() * 90000000000000 + 10000000000000).toString();
};

export const formatDateTime = () => {
  const now = new Date();
  return {
    date: now.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
    time: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
  };
};
