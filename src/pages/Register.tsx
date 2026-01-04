import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, ArrowRight } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"attendee" | "organizer">("attendee");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register(name, email, password, role);
    navigate(role === "organizer" ? "/dashboard" : "/events");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-accent opacity-90" />
        <img
          src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1200&q=80"
          alt="Event"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center">
            <h2 className="text-4xl font-display font-bold text-accent-foreground mb-4">
              Start Your Journey
            </h2>
            <p className="text-accent-foreground/80 text-lg max-w-md">
              Create and manage events or discover experiences that match your
              interests.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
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
            Create an account
          </h1>
          <p className="text-muted-foreground mb-8">
            Join Vibe Hub and start your journey
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <Label className="text-foreground mb-3 block">I want to</Label>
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
                    Attend Events
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">
                    Discover & book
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
                    Host Events
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">
                    Create & manage
                  </p>
                </button>
              </div>
            </div>

            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-foreground">
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="mt-2 bg-card border-border text-foreground"
                required
              />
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
              Create Account
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
