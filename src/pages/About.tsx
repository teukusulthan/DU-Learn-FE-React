import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

export default function About() {
  return (
    <div className="h-[calc(100vh-62px)] flex flex-col items-center justify-center bg-zinc-950 text-zinc-100 px-6">
      <div className="max-w-2xl text-center">
        <Badge className="mb-4 px-6 text-2xl border border-zinc-800 bg-zinc-950 text-zinc-300">
          About
        </Badge>

        <h1 className="text-9xl mb-6">🥶</h1>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Hi, I’m Alterfrost
        </h1>

        <p className="mt-4 text-zinc-400 leading-relaxed">
          I’m a passionate developer who enjoys building clean, modern web
          applications with React, Tailwind CSS, and Express/Prisma on the
          backend. This blog is my place to share lessons learned, coding tips,
          and ideas I find exciting along my journey as a developer.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            variant="outline"
            className="border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-950 hover:border-zinc-500 hover:text-zinc-100"
          >
            <a
              href="https://github.com/teukusulthan"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-950 hover:border-zinc-500 hover:text-zinc-100"
          >
            <a
              href="https://www.linkedin.com/in/teuku-sulthan-4171a32a7/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-950 hover:border-zinc-500 hover:text-zinc-100"
          >
            <a href="mailto:teukusultanul@gmail.com">Email Me</a>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-6 text-sm text-zinc-500">
        © {new Date().getFullYear()} Sulthan — All rights reserved.
      </div>
    </div>
  );
}
