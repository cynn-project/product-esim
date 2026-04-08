import { useState, useMemo } from 'react';
import { products, regions, types } from '../data/products';
import ProductCard from '../components/ProductCard';
import FilterDropdown from '../components/FilterDropdown';

const ProductList = () => {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState(regions[0]);
  const [type, setType] = useState(types[0]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.country.toLowerCase().includes(search.toLowerCase());
      const matchRegion = region === regions[0] || p.region === region;
      const matchType = type === types[0] || p.type === type;
      return matchSearch && matchRegion && matchType;
    });
  }, [search, region, type]);

  return (
    <div className="page-container">
      {/* Top Header */}
      <header className="bg-primary">
        <div className="px-5 pt-5 pb-6">
          <div className="flex items-center gap-3 mb-5">
            <button className="text-white/70 hover:text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <h1 className="font-display font-bold text-white text-xl">Travel eSIM</h1>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Cari Produk yang Anda Mau"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/15 text-white placeholder-white/60 rounded-2xl px-5 py-3.5 pr-12 text-sm
                         focus:outline-none focus:bg-white/20 transition-all duration-200 font-sans"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2 mt-3">
            <FilterDropdown
              label="Region"
              options={regions}
              value={region}
              onChange={setRegion}
            />
            <FilterDropdown
              label="Jenis"
              options={types}
              value={type}
              onChange={setType}
            />
          </div>
        </div>
      </header>

      {/* Product Grid */}
      <main className="p-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
          
            <h3 className="font-display font-bold text-gray-700 text-lg">Produk tidak ditemukan</h3>
            <p className="text-gray-400 text-sm mt-2">Coba ubah filter atau kata kunci pencarian</p>
            <button
              onClick={() => { setSearch(''); setRegion(regions[0]); setType(types[0]); }}
              className="mt-4 text-primary font-semibold text-sm hover:underline"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-400 font-medium mb-3">
              {filtered.length} produk tersedia
            </p>
            <div className="grid grid-cols-2 gap-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default ProductList;
