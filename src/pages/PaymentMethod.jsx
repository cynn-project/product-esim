import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePurchase } from '../context/PurchaseContext';
import { paymentMethods } from '../data/products';
import { formatPriceShort } from '../utils/formatPrice';
import Button from '../components/Button';
import Header from '../components/Header';

const bankColors = {
  BCA: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  Mandiri: { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
  BRI: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-300' },
};

const PaymentMethod = () => {
  const navigate = useNavigate();
  const {
    selectedProduct, selectedDataSize, selectedDuration,
    customerData, setCustomerData,
    selectedPayment, setSelectedPayment,
    getTotalPrice, SERVICE_FEE,
    confirmPurchase,
  } = usePurchase();

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); 

  if (!selectedProduct) {
    navigate('/');
    return null;
  }

  const today = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });

  const validateCustomer = () => {
    const e = {};
    if (!customerData.name.trim()) e.name = 'Nama wajib diisi';
    if (!customerData.email.trim() || !/\S+@\S+\.\S+/.test(customerData.email)) e.email = 'Email tidak valid';
    if (!customerData.whatsapp.trim() || !/^[0-9]{10,13}$/.test(customerData.whatsapp.replace(/\s/g, ''))) e.whatsapp = 'Nomor WhatsApp tidak valid';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNextStep = () => {
    if (validateCustomer()) setStep(2);
  };

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      confirmPurchase();
      navigate('/invoice');
    }, 1500);
  };

  const totalPrice = getTotalPrice();
  const grandTotal = totalPrice + SERVICE_FEE;

  return (
    <div className="page-container">
      <Header
        title={step === 1 ? 'Detail Pemesan' : 'Metode Pembayaran'}
        showBack
        step={step}
        totalSteps={2}
      />

      <div className="p-5 pb-6 animate-slide-up">
        {/* Order Summary */}
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-4 mb-6 border border-primary/10">
          <p className="section-label text-primary/60">Ringkasan Paket</p>
          <div className="space-y-2">
            {[
              { label: 'Paket Terpilih', value: selectedProduct.name },
              { label: 'Data Tersedia', value: `${selectedDataSize} GB` },
              { label: 'Tanggal Pesanan', value: today },
              { label: 'Jumlah', value: '1' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm font-semibold text-gray-800">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-4">
            <h3 className="font-display font-bold text-gray-800 text-lg">Data Pelanggan</h3>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Nama</label>
              <input
                type="text"
                placeholder="Masukan Nama Pelanggan"
                value={customerData.name}
                onChange={(e) => setCustomerData({ ...customerData, name: e.target.value })}
                className={`input-field ${errors.name ? 'border-red-400 focus:ring-red-200 focus:border-red-400' : ''}`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Alamat Email</label>
              <input
                type="email"
                placeholder="Masukan Email Pelanggan"
                value={customerData.email}
                onChange={(e) => setCustomerData({ ...customerData, email: e.target.value })}
                className={`input-field ${errors.email ? 'border-red-400 focus:ring-red-200 focus:border-red-400' : ''}`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Nomor WhatsApp</label>
              <input
                type="tel"
                placeholder="Masukan Nomor HP Pelanggan"
                value={customerData.whatsapp}
                onChange={(e) => setCustomerData({ ...customerData, whatsapp: e.target.value })}
                className={`input-field ${errors.whatsapp ? 'border-red-400 focus:ring-red-200 focus:border-red-400' : ''}`}
              />
              {errors.whatsapp && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.whatsapp}</p>}
              <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                Jika terjadi kendala, kami akan menghubungi ke nomor ini
              </p>
            </div>
          </div>
        ) : (
          /* Payment Methods */
          <div className="space-y-4">
            <h3 className="font-display font-bold text-gray-800 text-lg">Pilih Metode Pembayaran</h3>

            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const isSelected = selectedPayment === method.id;
                const colors = method.bank ? bankColors[method.bank] : null;

                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-200
                      ${isSelected ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                  >
                    <div className="flex items-center gap-3">
                      {method.id === 'saldo' ? (
                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-xl">
                          💳
                        </div>
                      ) : (
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold border ${colors.bg} ${colors.text} ${colors.border}`}>
                          {method.bank}
                        </div>
                      )}
                      <div className="text-left">
                        <p className="font-semibold text-gray-800 text-sm">{method.name}</p>
                        {method.balance && (
                          <p className="text-xs text-gray-400 mt-0.5">{formatPriceShort(method.balance)}</p>
                        )}
                      </div>
                    </div>

                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
                      ${isSelected ? 'border-primary' : 'border-gray-300'}`}>
                      {isSelected && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Price Breakdown */}
            <div className="bg-gray-50 rounded-2xl p-4 space-y-2.5 mt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Harga</span>
                <span className="font-semibold text-gray-800">{formatPriceShort(totalPrice)},00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Biaya Layanan</span>
                <span className="font-semibold text-gray-800">{formatPriceShort(SERVICE_FEE)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2.5 flex justify-between">
                <span className="font-display font-bold text-gray-800">Total</span>
                <span className="font-display font-bold text-primary text-lg">{formatPriceShort(grandTotal)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-4 shadow-xl z-20">
        {step === 1 ? (
          <Button onClick={handleNextStep}>Lanjutkan</Button>
        ) : (
          <Button onClick={handleConfirm} loading={loading}>
            {loading ? 'Memproses...' : 'Lanjutkan'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default PaymentMethod;