import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { products } from '../data/products';
import { usePurchase } from '../context/PurchaseContext';
import { formatPriceShort } from '../utils/formatPrice';
import Button from '../components/Button';
import Header from '../components/Header';

const extraImages = {
  1: [
    'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80',
    'https://images.unsplash.com/photo-1562822811-d6db5d304b43?w=600&q=80',
  ],
  2: [
    'https://images.unsplash.com/photo-1580630274246-ed0fc88a5a40?w=600&q=80',
    'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=600&q=80',
  ],
  3: [
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&q=80',
    'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=600&q=80',
  ],
  4: [
    'https://images.unsplash.com/photo-1548678671-e52dd0e86f3e?w=600&q=80',
    'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=600&q=80',
  ],
  5: [
    'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&q=80',
    'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600&q=80',
  ],
  6: [
    'https://images.unsplash.com/photo-1499856871958-5b9357976b82?w=600&q=80',
    'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=600&q=80',
  ],
  7: [
    'https://images.unsplash.com/photo-1524293581917-878a6d017c71?w=600&q=80',
    'https://images.unsplash.com/photo-1546268060-2592ff93ee24?w=600&q=80',
  ],
  8: [
    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80',
    'https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=600&q=80',
  ],
};

const Carousel = ({ product }) => {
  const [active, setActive] = useState(0);
  const touchStartX = useRef(null);
  const images = [product.image, ...(extraImages[product.id] || [])];

  const prev = () => setActive((p) => (p - 1 + images.length) % images.length);
  const next = () => setActive((p) => (p + 1) % images.length);

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -40) next();
    else if (dx > 40) prev();
    touchStartX.current = null;
  };

  return (
    <div
      className="relative h-64 overflow-hidden bg-gray-900"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slides */}
      {images.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: i === active ? 1 : 0, zIndex: i === active ? 1 : 0 }}
        >
          <img
            src={src}
            alt={`${product.name} ${i + 1}`}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = `https://placehold.co/600x400/2D3FE0/white?text=${product.flag}`; }}
          />
        </div>
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />

      {/* Arrow buttons — desktop only */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white items-center justify-center transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button
            onClick={next}
            className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white items-center justify-center transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </>
      )}

      {/* Dots + flag at bottom */}
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-20">
        <div>
          <span className="text-3xl drop-shadow">{product.flag}</span>
          {images.length > 1 && (
            <div className="flex gap-1.5 mt-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${i === active ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50'}`}
                />
              ))}
            </div>
          )}
        </div>
        {/* Image counter */}
        <span className="text-white/70 text-xs font-semibold bg-black/30 px-2.5 py-1 rounded-full backdrop-blur-sm">
          {active + 1}/{images.length}
        </span>
      </div>
    </div>
  );
};

const SelectorPill = ({ options, value, onChange, suffix }) => (
  <div className="flex gap-2 flex-wrap">
    {options.map((opt) => (
      <button
        key={opt}
        onClick={() => onChange(opt)}
        className={`px-5 py-2 rounded-xl font-display font-bold text-sm transition-all duration-200 active:scale-95
          ${value === opt
            ? 'bg-primary text-white shadow-md'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
      >
        {opt}{suffix}
      </button>
    ))}
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    selectedProduct, setSelectedProduct,
    selectedDataSize, setSelectedDataSize,
    selectedDuration, setSelectedDuration,
    getTotalPrice,
  } = usePurchase();

  const productFromUrl = products.find((p) => p.id === parseInt(id));
  const product = productFromUrl || selectedProduct;

  useEffect(() => {
    if (productFromUrl) {
      setSelectedProduct(productFromUrl);
      setSelectedDataSize(productFromUrl.dataSizes[0]);
      setSelectedDuration(productFromUrl.durations[0]);
    }
  }, [id]); 

  if (!product) {
    return (
      <div className="page-container flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-4xl mb-3"></div>
          <p className="font-display font-bold text-gray-700">Produk tidak ditemukan</p>
          <button onClick={() => navigate('/')} className="text-primary mt-2 text-sm font-semibold hover:underline">
            Kembali ke daftar
          </button>
        </div>
      </div>
    );
  }

  const handleConfirm = () => navigate('/payment');

  return (
    <div className="page-container">
      <Header title={product.name} showBack />

      {/* Carousel */}
      <Carousel product={product} />

      {/* Content */}
      <div className="p-5 space-y-6 pb-6 animate-slide-up">
        {/* Header info */}
        <div>
          <h2 className="font-display font-bold text-xl text-gray-900">{product.name}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-gray-400 font-medium">Region {product.region}</span>
            <span className="text-gray-200">•</span>
            {product.type === 'Instant' ? (
              <span className="badge-instant">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                Instant
              </span>
            ) : (
              <span className="badge-topupable">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.1"/></svg>
                Topupable
              </span>
            )}
          </div>
        </div>

        {/* Country Coverage */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <p className="section-label">Cakupan negara</p>
          <p className="font-display font-semibold text-gray-800">{product.country}</p>
        </div>

        {/* Data Size */}
        <div>
          <p className="section-label">Ukuran Data</p>
          {selectedDataSize && (
            <SelectorPill
              options={product.dataSizes}
              value={selectedDataSize}
              onChange={setSelectedDataSize}
              suffix="GB"
            />
          )}
        </div>

        {/* Duration */}
        <div>
          <p className="section-label">Pilih Jumlah Hari</p>
          {selectedDuration && (
            <SelectorPill
              options={product.durations}
              value={selectedDuration}
              onChange={setSelectedDuration}
              suffix=" Hari"
            />
          )}
        </div>

        {/* Description */}
        <div>
          <p className="section-label">Deskripsi</p>
          <ul className="space-y-2.5">
            {product.description.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                <span className="text-primary mt-0.5 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 8 12 12 14 14"/>
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-4 shadow-xl z-20">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500 font-medium">Total Harga</span>
          <span className="font-display font-bold text-primary text-xl">{formatPriceShort(getTotalPrice())}</span>
        </div>
        <Button onClick={handleConfirm}>Pesan Sekarang</Button>
      </div>
    </div>
  );
};

export default ProductDetail;