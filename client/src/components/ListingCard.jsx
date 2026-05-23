import { Heart, MapPin, ShoppingBag, Star } from 'lucide-react';

export default function ListingCard({ listing, onDetails, onBuy, wished, onWishlist }) {
  const image = listing.image || listing.images?.[0] || 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80';
  const title = listing.title || listing.name;
  const location = listing.location?.district ? `${listing.location.district}, ${listing.location.state}` : listing.location;
  const price = listing.pricePerUnit ? `Rs. ${listing.pricePerUnit.toLocaleString('en-IN')} / ${listing.unit}` : listing.price;

  return (
    <article className="card overflow-hidden p-0">
      <div className="relative">
        <img src={image} alt={title} className="h-52 w-full object-cover" />
        <button className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-2xl bg-white/90 text-slate-700 shadow-soft backdrop-blur dark:bg-slate-900/90 dark:text-white" onClick={onWishlist} aria-label="Save listing">
          <Heart size={18} className={wished ? 'fill-rose-500 text-rose-500' : ''} />
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-field-100 px-3 py-1 text-xs font-bold text-field-700 dark:bg-field-500/15 dark:text-field-200">{listing.cropName}</span>
          <span className="flex items-center gap-1 text-xs font-bold text-amber-600"><Star size={14} className="fill-amber-400" /> {listing.qualityGrade || listing.grade || 'A'}</span>
        </div>
        <h2 className="mt-4 text-lg font-extrabold">{title}</h2>
        <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><MapPin size={15} /> {location}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-extrabold">{price}</p>
            <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{listing.quantity} {listing.unit} available</p>
          </div>
          <ShoppingBag className="text-field-600" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button className="btn-primary px-3 py-2" onClick={onBuy}>Buy</button>
          <button className="btn-secondary px-3 py-2" onClick={onDetails}>Details</button>
        </div>
      </div>
    </article>
  );
}
