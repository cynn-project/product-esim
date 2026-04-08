import { useNavigate } from 'react-router-dom';
import { usePurchase } from '../context/PurchaseContext';
import { formatPriceShort } from '../utils/formatPrice';
import Button from '../components/Button';

const maskEmail = (email) => {
  if (!email) return '';
  const [user, domain] = email.split('@');
  return `${'*'.repeat(Math.max(1, user.length - 3))}${user.slice(-3)}@${domain}`;
};

const maskPhone = (phone) => {
  if (!phone) return '';
  return `${'*'.repeat(Math.max(1, phone.length - 4))}${phone.slice(-4)}`;
};

const Row = ({ label, value, valueClass = '' }) => (
  <div className="flex justify-between items-start py-2.5 border-b border-gray-50 last:border-0">
    <span className="text-sm text-gray-500 shrink-0">{label}</span>
    <span className={`text-sm font-semibold text-right ml-3 ${valueClass || 'text-gray-800'}`}>{value}</span>
  </div>
);

const SuccessBadgeIcon = () => (
  <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="48" cy="48" r="46" fill="#D1FAE5" opacity="0.5">
      <animate attributeName="r" values="40;48;40" dur="2.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    <path
      d="M48 6
         L58 10 L68 8 L74 17 L83 21 L83 32 L90 40 L86 50
         L90 60 L83 67 L83 78 L74 82 L68 91 L58 89 L48 93
         L38 89 L28 91 L22 82 L13 78 L13 67 L6 60 L10 50
         L6 40 L13 32 L13 21 L22 17 L28 8 L38 10 Z"
      fill="url(#greenGrad)"
    />
    <defs>
      <linearGradient id="greenGrad" x1="6" y1="6" x2="90" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#34D399"/>
        <stop offset="100%" stopColor="#059669"/>
      </linearGradient>
    </defs>
    <path
      d="M30 50 L42 62 L66 36"
      stroke="white"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const Invoice = () => {
  const navigate = useNavigate();
  const { invoice, resetPurchase } = usePurchase();

  if (!invoice) {
    navigate('/');
    return null;
  }

  const paymentLabel = {
    saldo: 'Saldo',
    va_bca: 'VA BCA',
    va_mandiri: 'VA Mandiri',
    va_bri: 'VA BRI',
  }[invoice.payment] || invoice.payment;

  const handleDone = () => {
    resetPurchase();
    navigate('/');
  };

  const handleBack = () => navigate(-1);

  return (
    <div className="page-container">
      <header className="bg-primary sticky top-0 z-30">
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="w-9 h-9 flex items-center justify-center rounded-full text-white/80 hover:bg-white/15 transition-all"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <h1 className="font-display font-bold text-white text-xl">Invoice</h1>
          </div>

          <div className="flex items-center gap-1.5">
            {[1, 2].map((s) => (
              <div
                key={s}
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 bg-green-500 border-green-500 text-white"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="p-5 pb-6 animate-slide-up">
        {/* Success Section */}
        <div className="flex flex-col items-center py-8">
          <SuccessBadgeIcon />

          <p className="font-display font-bold text-3xl text-gray-900 mt-5">
            {formatPriceShort(invoice.total)}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-gray-400 font-medium">{invoice.number}</span>
            <button className="text-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            </button>
          </div>

          <span className="mt-3 inline-flex items-center gap-2 bg-green-50 text-green-700 font-bold text-sm px-5 py-2 rounded-full border border-green-200">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Berhasil
          </span>
        </div>

        {/* Transaction Info */}
        <div className="card p-4 mb-4">
          <Row label="No. Ref" value={invoice.ref} />
          <Row label="Tgl Transaksi" value={invoice.date} />
          <Row label="Waktu Transaksi" value={invoice.time} />
          <Row label="Metode pembayaran" value={paymentLabel} />
        </div>

        {/* Transaction Detail */}
        <div className="card p-4 mb-4">
          <p className="font-display font-bold text-gray-800 mb-2">Detail Transaksi</p>
          <Row label="Produk" value={invoice.product.name} />
          <Row label="Data Tersedia" value={`${invoice.dataSize} GB`} />
          <Row label="Jumlah" value="1" />
          <Row label="Nama Pelanggan" value={invoice.customer.name} />
          <Row label="Nomor Whatsapp" value={maskPhone(invoice.customer.whatsapp)} />
          <Row label="Email" value={maskEmail(invoice.customer.email)} />
        </div>

        <div className="bg-blue-50 rounded-2xl p-4 mb-4 border border-blue-100">
          <div className="flex gap-3">
            <span className="text-blue-500 mt-0.5 flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </span>
            <p className="text-sm text-blue-700 leading-relaxed font-medium">
              Kami akan segera mengirimkan kode QR eSIM ke email Anda. Cek inbox (atau folder spam)!
            </p>
          </div>
        </div>

        {/* Payment Detail */}
        <div className="card p-4">
          <p className="font-display font-bold text-gray-800 mb-2">Detail Pembayaran</p>
          <Row label="Harga" value={`${formatPriceShort(invoice.amount)},00`} />
          <Row label="Biaya Transaksi" value={formatPriceShort(invoice.serviceFee)} />
          <div className="flex justify-between items-center pt-3 mt-1 border-t border-gray-100">
            <span className="font-display font-bold text-gray-800">Total</span>
            <span className="font-display font-bold text-primary text-lg">{formatPriceShort(invoice.total)}</span>
          </div>
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-4 shadow-xl z-20">
        <Button onClick={handleDone}>Selesai</Button>
      </div>
    </div>
  );
};

export default Invoice;