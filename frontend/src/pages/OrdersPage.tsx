import Container from '../components/layout/Container';
import { useGetOrdersQuery } from '../services/ordersApi';
import { formatCurrency } from '../utils/formatCurrency';
import { Link } from 'react-router-dom';

function formatOrderDate(dateString: string) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(dateString));
}

export default function OrdersPage() {
  const { data: orders, isLoading, isError } = useGetOrdersQuery();

  if (isLoading) {
    return (
      <Container>
        <div className="py-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Your Orders
          </h1>

          <div className="mt-6 space-y-6">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-60 animate-pulse rounded bg-slate-200" />
                  <div className="h-24 w-full animate-pulse rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container>
        <div className="py-16 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Unable to load orders</h1>
          <p className="mt-3 text-slate-600">
            Something went wrong while fetching your order history.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Continue Shopping
          </Link>
        </div>
      </Container>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <Container>
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12 text-center">
          <h1 className="text-3xl font-bold text-slate-900">No orders yet</h1>
          <p className="mt-3 max-w-md text-slate-600">
            You have not placed any orders yet. Start exploring products and place
            your first order.
          </p>
          <Link
            to="/"
            className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Shop Now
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
            Your Orders
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Track your recent purchases and order history.
          </p>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <section
              key={order.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Order ID</p>
                    <h2 className="mt-1 break-all text-sm font-semibold text-slate-900 sm:text-base">
                      {order.id}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8">
                    <div>
                      <p className="text-sm font-medium text-slate-500">Placed On</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {formatOrderDate(order.createdAt)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-slate-500">Total</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {formatCurrency(order.totalAmount)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-slate-200">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-20 w-20 overflow-hidden rounded-xl bg-slate-100">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div>
                        <h3 className="text-base font-semibold text-slate-900">
                          {item.product.name}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          Category: {item.product.category}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-sm text-slate-500">Unit Price</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {formatCurrency(item.price)}
                      </p>
                      <p className="mt-2 text-sm text-slate-500">Item Total</p>
                      <p className="mt-1 font-bold text-slate-900">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}