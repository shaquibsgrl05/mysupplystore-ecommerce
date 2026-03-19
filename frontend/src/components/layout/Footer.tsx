import Container from './Container';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-10 md:grid-cols-4">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">
              My Supply Store
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              A modern ecommerce experience built with React, Redux Toolkit,
              RTK Query, Express, Prisma, and PostgreSQL.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
              Shop
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>All Products</li>
              <li>Trending Items</li>
              <li>New Arrivals</li>
              <li>Best Sellers</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
              Support
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Orders</li>
              <li>Cart</li>
              <li>Login</li>
              <li>Help Center</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
              Highlights
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Responsive UI</li>
              <li>Mock Authentication</li>
              <li>Cart Persistence</li>
              <li>Order Management</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 py-5 text-center text-sm text-slate-500">
          © 2026 My Supply Store. Built for full-stack assessment.
        </div>
      </Container>
    </footer>
  );
}