import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container from '../components/layout/Container';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  clearCart,
  removeFromCart,
  updateCartItemQuantity,
} from '../features/cart/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';
import { useCreateOrderMutation } from '../services/ordersApi';
import toast from 'react-hot-toast';
import { clearCartFromStorage } from '../utils/cartStorage';

export default function CartPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const [createOrder, { isLoading }] = useCreateOrderMutation();

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  }, [cartItems]);

  const totalItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const handleDecrease = (id: string, quantity: number) => {
    dispatch(updateCartItemQuantity({ id, quantity: quantity - 1 }));
  };

  const handleIncrease = (id: string, quantity: number) => {
    dispatch(updateCartItemQuantity({ id, quantity: quantity + 1 }));
  };

 const handleRemove = (id: string) => {
  const item = cartItems.find((cartItem) => cartItem.id === id);
  dispatch(removeFromCart(id));

  if (item) {
    toast.success(`${item.name} removed from cart`);
  }
};

  const handlePlaceOrder = async () => {
  if (!cartItems.length) return;

  try {
    await createOrder({
      items: cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    }).unwrap();

    dispatch(clearCart());
    clearCartFromStorage();
    toast.success('Order placed successfully');
    navigate('/orders');
  } catch (error) {
    console.error('Failed to place order:', error);
    toast.error('Failed to place order. Please try again.');
  }
};

  if (!cartItems.length) {
    return (
      <Container>
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Your cart is empty</h1>
          <p className="mt-3 max-w-md text-slate-600">
            Looks like you have not added anything yet. Explore products and add
            your favorites to continue.
          </p>
          <Link
            to="/"
            className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Continue Shopping
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Shopping Cart
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {totalItems} item{totalItems > 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="h-28 w-full overflow-hidden rounded-xl bg-slate-100 sm:h-28 sm:w-28">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                          {item.name}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                          Price: {formatCurrency(item.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        className="w-fit text-sm font-medium text-red-600 transition hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex w-fit items-center overflow-hidden rounded-xl border border-slate-300 bg-white">
                        <button
                          type="button"
                          onClick={() => handleDecrease(item.id, item.quantity)}
                          className="px-4 py-2 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          -
                        </button>

                        <div className="min-w-12 border-x border-slate-300 px-4 py-2 text-center text-sm font-semibold text-slate-900">
                          {item.quantity}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleIncrease(item.id, item.quantity)}
                          className="px-4 py-2 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-base font-bold text-slate-900">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-slate-900">Order Summary</h2>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between text-lg font-bold text-slate-900">
                  <span>Total</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={isLoading}
              className="mt-6 w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isLoading ? 'Placing Order...' : 'Place Order'}
            </button>

            <Link
              to="/"
              className="mt-3 block w-full rounded-xl border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </Container>
  );
}