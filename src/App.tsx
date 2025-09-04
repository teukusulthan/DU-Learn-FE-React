import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import { Button } from "./components/ui/button";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import { AuthProvider } from "./context/AuthProvider";
import { useAuth } from "./hooks/useAuth";
import PrivateRoute from "./lib/PrivateRoute";

function Header() {
  const { token, logout } = useAuth();

  return (
    <div className="relative flex items-center justify-center py-3 bg-zinc-950 border-b border-1 border-zinc-800">
      <div className="flex gap-2">
        <Button
          className="text-zinc-300 hover:text-white hover:bg-zinc-950 rounded-none"
          asChild
          variant="ghost"
        >
          <Link to="/">Products</Link>
        </Button>
        {token && (
          <Button
            className="text-zinc-300 hover:text-white hover:bg-zinc-950 rounded-none"
            asChild
            variant="ghost"
          >
            <Link to="/dashboard">Dashboard</Link>
          </Button>
        )}

        <Button
          className="text-zinc-300 hover:text-white hover:bg-zinc-950 rounded-none"
          asChild
          variant="ghost"
        >
          <Link to="/cart">Cart</Link>
        </Button>
      </div>

      <div className="absolute right-4">
        {token ? (
          <Button
            onClick={logout}
            className="text-zinc-300 bg-red-600 rounded-sm hover:text-white hover:bg-red-500 px-6 mx-4"
          >
            Logout
          </Button>
        ) : (
          <Button
            className="text-zinc-300 bg-yellow-600 rounded-sm hover:text-white hover:bg-yellow-500 px-6 mx-4"
            asChild
            variant="ghost"
          >
            <Link to="/login">Login</Link>
          </Button>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
