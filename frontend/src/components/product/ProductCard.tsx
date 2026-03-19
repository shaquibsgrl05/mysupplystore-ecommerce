import { Link } from 'react-router-dom';
import type { Product } from '../../services/productsApi';
import { useAppDispatch } from '../../hooks/redux';
import { addToCart } from '../../features/cart/cartSlice';
import { formatCurrency } from '../../utils/formatCurrency';
import toast from 'react-hot-toast';

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      })
    );

    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
            {product.category}
          </div>
        </div>
      </Link>

      <div className="p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-slate-900">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-lg font-bold text-slate-900">
            {formatCurrency(product.price)}
          </span>

          <button
            onClick={handleAddToCart}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}