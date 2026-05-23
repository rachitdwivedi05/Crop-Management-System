import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import ListingCard from '../../components/ListingCard';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import { platformService } from '../../services/platformService';
import { usePlatformStore } from '../../store/platformStore';

export default function MarketplacePublic() {
  const navigate = useNavigate();
  const { marketplaceFilter, setMarketplaceFilter, wishlist, toggleWishlist } = usePlatformStore();
  const [data, setData] = useState({ items: [] });
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    platformService.getProducts(marketplaceFilter).then(setData);
  }, [marketplaceFilter]);

  return (
    <main className="page-shell px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PageHeader eyebrow="Marketplace" title="Buy directly from verified farmers" description="Search fresh produce, compare mandi-linked prices, and place orders with trusted sellers across India." />
        <div className="mb-6 grid gap-3 md:grid-cols-[1fr_180px_180px_180px]">
          <input className="input" placeholder="Search crop or location" value={marketplaceFilter.search} onChange={(event) => setMarketplaceFilter({ search: event.target.value })} />
          <input className="input" placeholder="Crop" value={marketplaceFilter.crop} onChange={(event) => setMarketplaceFilter({ crop: event.target.value })} />
          <input className="input" placeholder="State" value={marketplaceFilter.state} onChange={(event) => setMarketplaceFilter({ state: event.target.value })} />
          <select className="input" value={marketplaceFilter.sort} onChange={(event) => setMarketplaceFilter({ sort: event.target.value })}>
            <option value="latest">Latest</option>
            <option value="price_low">Price low</option>
            <option value="price_high">Price high</option>
            <option value="quantity">Quantity</option>
          </select>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.items.map((listing) => (
            <ListingCard
              key={listing._id || listing.id}
              listing={listing}
              wished={wishlist.includes(listing._id || listing.id)}
              onWishlist={() => toggleWishlist(listing._id || listing.id)}
              onDetails={() => setSelected(listing)}
              onBuy={() => navigate('/login')}
            />
          ))}
        </div>
        {!data.items.length && <EmptyState title="No listings found" description="Try changing crop, state, or sort filters." />}
      </div>
      <Modal open={Boolean(selected)} title={selected?.title || 'Product details'} onClose={() => setSelected(null)}>
        {selected && (
          <div className="grid gap-5">
            <img className="h-72 w-full rounded-2xl object-cover" src={selected.image || selected.images?.[0]} alt={selected.title} />
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950"><p className="text-xs font-bold uppercase text-slate-500">Price</p><p className="mt-2 font-bold">Rs. {(selected.pricePerUnit || 0).toLocaleString('en-IN')} / {selected.unit}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950"><p className="text-xs font-bold uppercase text-slate-500">Available</p><p className="mt-2 font-bold">{selected.quantity} {selected.unit}</p></div>
            </div>
            <button className="btn-primary" onClick={() => navigate('/login')}>Login to place order</button>
          </div>
        )}
      </Modal>
    </main>
  );
}
