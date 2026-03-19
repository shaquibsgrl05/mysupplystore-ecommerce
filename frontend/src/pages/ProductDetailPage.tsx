import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Container from '../components/layout/Container';
import { useGetProductByIdQuery } from '../services/productsApi';
import { useAppDispatch } from '../hooks/redux';
import { addToCart } from '../features/cart/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { data: product, isLoading, isError } = useGetProductByIdQuery(id ?? '', {
    skip: !id,
  });

  const [quantity, setQuantity] = useState(1);

  const maxQuantity = useMemo(() => {
    if (!product?.stock) return 1;
    return Math.min(product.stock, 10);
  }, [product]);

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => Math.min(maxQuantity, prev + 1));
  };

  const handleAddToCart = () => {
  if (!product) return;

  dispatch(
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    })
  );

  toast.success(`${product.name} added to cart`);
  navigate('/cart');
};

  if (isLoading) {
    return (
      <Container>
        <div className="py-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="aspect-square animate-pulse rounded-3xl bg-slate-200" />
            <div className="space-y-4">
              <div className="h-6 w-32 animate-pulse rounded bg-slate-200" />
              <div className="h-10 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-24 w-full animate-pulse rounded bg-slate-200" />
              <div className="h-8 w-24 animate-pulse rounded bg-slate-200" />
              <div className="h-12 w-40 animate-pulse rounded bg-slate-200" />
              <div className="h-12 w-48 animate-pulse rounded bg-slate-200" />
            </div>
          </div>
        </div>
      </Container>
    );
  }

  if (isError || !product) {
    return (
      <Container>
        <div className="py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Product not found</h1>
          <p className="mt-3 text-slate-600">
            The product you are looking for does not exist or could not be loaded.
          </p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
          >
            Back to Products
          </button>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <div className="aspect-square bg-slate-100">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {product.category}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <span className="text-3xl font-bold text-slate-900">
                {formatCurrency(product.price)}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  product.stock > 0
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-sm font-medium text-slate-700">Quantity</p>

              <div className="flex w-fit items-center overflow-hidden rounded-xl border border-slate-300 bg-white">
                <button
                  type="button"
                  onClick={handleDecrease}
                  className="px-4 py-3 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  -
                </button>

                <div className="min-w-14 border-x border-slate-300 px-4 py-3 text-center text-sm font-semibold text-slate-900">
                  {quantity}
                </div>

                <button
                  type="button"
                  onClick={handleIncrease}
                  className="px-4 py-3 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="rounded-xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="rounded-xl border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                Continue Shopping
              </button>
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-semibold text-slate-900">Why you’ll love it</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Premium quality and modern design</li>
                <li>• Smooth purchase flow with instant cart updates</li>
                <li>• Responsive experience across mobile and desktop</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}