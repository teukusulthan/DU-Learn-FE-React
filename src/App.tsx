import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import "./App.css";
import { Button } from "./components/ui/button";
import Home from "./pages/Home";
import Posts from "./pages/Posts";
import About from "./pages/About";
import PostDetail from "./pages/PostDetail";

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
          <Link to="/posts">Posts</Link>
        </Button>
        <Button
          className="text-zinc-300 hover:text-white hover:bg-zinc-950 rounded-none"
          asChild
          variant="ghost"
        >
          <Link to="/about">About</Link>
        </Button>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />}>
          <Route path=":postId" element={<PostDetail />} />
        </Route>
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
