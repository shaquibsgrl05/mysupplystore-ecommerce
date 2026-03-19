import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';

export default function NotFoundPage() {
  return (
    <Container>
      <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-10 text-center">
        <h1 className="text-4xl font-bold text-slate-900">404</h1>
        <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
        <Link
          to="/"
          className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
        >
          Go Home
        </Link>
      </div>
    </Container>
  );
}