
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="w-full bg-zinc-950 border-b border-zinc-800 py-3 mb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-extrabold text-orange-500 hover:text-orange-400 transition"
            >
              Meddit
            </Link>
          </div>

          {/* Navegação */}
          <nav className="flex items-center gap-3">
            <Link
              to="/"
              className="px-3 py-2 rounded-md text-sm font-medium text-zinc-300 hover:text-zinc-100 hover:bg-zinc-900 transition"
            >
              Home
            </Link>

            <Link
              to="/createpost"
              className="px-3 py-2 rounded-md text-sm font-medium text-zinc-300 hover:text-zinc-100 hover:bg-zinc-900 transition"
            >
              Criar post
            </Link>

            <Link
              to="/register"
              className="px-4 py-2 rounded-full text-sm font-bold bg-orange-600 text-white hover:bg-orange-500 transition"
            >
              Registrar
            </Link>
          </nav>

        </div>
      </div>
    </header>
  );
}
