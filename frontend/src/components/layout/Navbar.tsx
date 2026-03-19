import { Link, NavLink, useNavigate } from 'react-router-dom';
import Container from './Container';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { logout } from '../../features/auth/authSlice';

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const items = useAppSelector((state) => state.cart.items);
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${
      isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
    }`;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container>
        <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold tracking-tight text-slate-900">
              My Supply Store
            </Link>

            {isAuthenticated && user ? (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 lg:hidden">
                Hi, {user.name}
              </span>
            ) : null}
          </div>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>

            <NavLink to="/orders" className={linkClass}>
              Orders
            </NavLink>

            <NavLink to="/cart" className={linkClass}>
              Cart ({cartCount})
            </NavLink>

            {!isAuthenticated ? (
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>
            ) : (
              <div className="flex items-center gap-3">
                <span className="hidden text-sm font-medium text-slate-700 lg:inline">
                  Hi, {user?.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                >
                  Logout
                </button>
              </div>
            )}
          </nav>
        </div>
      </Container>
    </header>
  );
}