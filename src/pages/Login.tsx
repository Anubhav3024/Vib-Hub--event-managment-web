import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, ArrowRight } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"attendee" | "organizer">("attendee");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password, role);
    navigate(role === "organizer" ? "/dashboard" : "/events");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div
              className="w-10 h-10 rounded-full bg-cover bg-center"
              style={{
                backgroundImage: "url(/logo.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                WebkitMaskImage:
                  "radial-gradient(circle, black 100%, transparent 100%)",
                maskImage:
                  "radial-gradient(circle, black 100%, transparent 100%)",
              }}
            />
            <span className="text-xl font-display font-bold">
              <span className="text-white">Vibe </span>
              <span className="text-primary">Hub</span>
            </span>
          </Link>

          <h1 className="text-3xl font-display font-bold text-foreground mb-2">
            Welcome back
          </h1>
          <p className="text-muted-foreground mb-8">
            Sign in to your account to continue
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <Label className="text-foreground mb-3 block">I am an</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("attendee")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    role === "attendee"
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <span
                    className={`font-medium ${
                      role === "attendee" ? "text-primary" : "text-foreground"
                    }`}
                  >
                    Attendee
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">
                    Looking for events
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("organizer")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    role === "organizer"
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <span
                    className={`font-medium ${
                      role === "organizer" ? "text-primary" : "text-foreground"
                    }`}
                  >
                    Organizer
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">
                    Hosting events
                  </p>
                </button>
              </div>
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 bg-card border-border text-foreground"
                required
              />
            </div>

            {/* Password */}
            <div>
              <Label htmlFor="password" className="text-foreground">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-2 bg-card border-border text-foreground"
                required
              />
            </div>

            <Button
              type="submit"
              variant="gradient"
              size="lg"
              className="w-full"
            >
              Sign In
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-primary opacity-90" />
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80"
          alt="Event"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center">
            <h2 className="text-4xl font-display font-bold text-primary-foreground mb-4">
              Discover Amazing Events
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-md">
              Join thousands of people experiencing unforgettable moments at
              events near you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
