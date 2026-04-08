import { useNavigate } from 'react-router-dom';
import { usePurchase } from '../context/PurchaseContext';
import { formatPriceShort } from '../utils/formatPrice';

const TypeBadge = ({ type }) => {
  if (type === 'Instant') {
    return (
      <span className="badge-instant">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
        Instant
      </span>
    );
  }
  return (
    <span className="badge-topupable">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.1"/>
      </svg>
      Topupable
    </span>
  );
};

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { setSelectedProduct, setSelectedDataSize, setSelectedDuration } = usePurchase();

  const handleBuy = () => {
    setSelectedProduct(product);
    setSelectedDataSize(product.dataSizes[0]);
    setSelectedDuration(product.durations[0]);
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="card animate-fade-in cursor-pointer group" onClick={handleBuy}>
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.src = `https://placehold.co/600x400/2D3FE0/white?text=${product.flag}`; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 right-3">
          <TypeBadge type={product.type} />
        </div>
        <div className="absolute bottom-3 left-3 text-2xl">{product.flag}</div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display font-bold text-gray-900 text-base">{product.name}</h3>
        <p className="text-xs text-gray-400 mt-0.5 font-medium">Region {product.region}</p>

        <div className="flex items-center justify-between mt-3">
          <p className="font-display font-bold text-primary text-lg">
            {formatPriceShort(product.price)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
