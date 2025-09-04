import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setErrorMsg("Email dan password wajib diisi.");
      return;
    }

    if (email === "sulthan@admin" && password === "admin") {
      login("token_abc");
      navigate("/dashboard");
    } else {
      setErrorMsg("username atau password salah!");
    }
  };

  return (
    <div className="h-[calc(100vh-62px)] bg-zinc-950 flex items-center justify-center px-4">
      <form onSubmit={handleLogin} className="w-full max-w-sm">
        <Card className="border border-zinc-800 bg-zinc-900 text-zinc-100 shadow">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-zinc-100">
              Login to your account
            </CardTitle>
            <CardDescription className="text-zinc-400">
              Enter your email below to login to your account
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email" className="text-zinc-300">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-500
                             focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                />
              </div>

              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password" className="text-zinc-300">
                    Password
                  </Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="enter your password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-500
                             focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                />
              </div>

              {errorMsg && <p className="text-sm text-red-400">{errorMsg}</p>}
            </div>
          </CardContent>

          <CardFooter className="flex-col gap-2">
            <Button
              type="submit"
              className="w-full bg-yellow-600 text-white hover:bg-yellow-500"
            >
              Login
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
