import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import "./App.css";
import { Button } from "./components/ui/button";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <BrowserRouter>
      <div className="flex justify-center gap-2 py-3 bg-zinc-950 border-b border-1 border-zinc-800">
        <Button
          className="text-zinc-300 hover:text-white hover:bg-zinc-950 rounded-none"
          asChild
          variant="ghost"
        >
          <Link to="/">Home</Link>
        </Button>
        <Button
          className="text-zinc-300 hover:text-white hover:bg-zinc-950 rounded-none"
          asChild
          variant="ghost"
        >
          <Link to="/products">Products</Link>
        </Button>
        <Button
          className="text-zinc-300 hover:text-white hover:bg-zinc-950 rounded-none"
          asChild
          variant="ghost"
        >
          <Link to="/cart">Cart</Link>
        </Button>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />}>
          <Route path=":productId" element={<ProductDetail />} />
        </Route>
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
