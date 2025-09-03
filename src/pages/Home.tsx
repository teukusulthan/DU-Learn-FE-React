import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

export default function Home() {
  return (
    <div className="h-[calc(100vh-62px)] bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center">
      <div className="text-center max-w-xl px-4 pb-20">
        <Badge className="text-2xl border border-zinc-800 bg-zinc-950 px-4 text-zinc-300 mb-4">
          Welcome
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          <span className="text-blue-300">Alterfrost's</span> Blog
        </h1>
        <p className="mt-4 text-zinc-400">
          a place where I post blogs about my daily life and myself
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="bg-zinc-100 text-zinc-900 hover:bg-zinc-300 cursor-pointer"
          >
            <Link to="/posts">Read Blogs</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-zinc-700 bg-zinc-950 text-zinc-200 hover:bg-zinc-900 hover:text-zinc-300 cursor-pointer"
          >
            <Link to="/about">About Me</Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-6 text-sm text-zinc-500">
        © {new Date().getFullYear()} Teuku Sulthan — All rights reserved.
      </div>
    </div>
  );
}
