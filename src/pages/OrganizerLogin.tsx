import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, ArrowRight, LayoutDashboard } from "lucide-react";

const OrganizerLogin = () => {
  const navigate = useNavigate();
  const { user, login, register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");

  // Navigate to dashboard once user is authenticated as organizer
  useEffect(() => {
    if (user?.role === "organizer") {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      register(name, email, password, "organizer");
    } else {
      login(email, password, "organizer");
    }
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
            {isSignUp ? "Start Hosting Events" : "Welcome Back, Organizer"}
          </h1>
          <p className="text-muted-foreground mb-8">
            {isSignUp
              ? "Create your organizer account to start hosting"
              : "Sign in to manage your events"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isSignUp && (
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Organization / Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name or Company"
                  className="mt-2 bg-card border-border text-foreground"
                  required
                />
              </div>
            )}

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
              {isSignUp ? "Create Organizer Account" : "Sign In to Dashboard"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-muted-foreground mt-6">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary hover:underline"
            >
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </p>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              Looking to attend events?{" "}
              <Link
                to="/attendee-login"
                className="text-primary hover:underline"
              >
                Switch to Attendee
              </Link>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-primary opacity-90" />
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"
          alt="Event hosting"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center">
            <LayoutDashboard className="w-16 h-16 text-primary-foreground mx-auto mb-6" />
            <h2 className="text-4xl font-display font-bold text-primary-foreground mb-4">
              Host Unforgettable Events
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-md">
              Create events, sell tickets, and track your success with powerful
              analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerLogin;
