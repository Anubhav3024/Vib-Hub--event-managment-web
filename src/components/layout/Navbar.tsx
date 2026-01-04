import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LogOut,
  LayoutDashboard,
  Ticket,
  Menu,
  X,
  History,
  DollarSign,
  CalendarDays,
  Search,
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isOrganizer = user?.role === "organizer";
  const isAttendee = user?.role === "attendee";

  // Role-specific navigation links
  const navLinks = isAuthenticated
    ? isOrganizer
      ? [
          { href: "/dashboard", label: "Dashboard" },
          { href: "/create-event", label: "Create Event" },
          { href: "/about", label: "About" },
        ]
      : [
          { href: "/events", label: "Discover Events" },
          { href: "/my-tickets", label: "My Tickets" },
          { href: "/about", label: "About" },
        ]
    : [{ href: "/about", label: "About" }];

  const attendeeMenuItems = [
    { href: "/events", label: "Discover Events", icon: Search },
    { href: "/my-tickets", label: "My Tickets", icon: Ticket },
    { href: "/history", label: "History", icon: History },
  ];

  const organizerMenuItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/create-event", label: "Create Event", icon: CalendarDays },
    { href: "/dashboard", label: "Your Profits", icon: DollarSign },
  ];

  const menuItems = isOrganizer ? organizerMenuItems : attendeeMenuItems;

  // Determine home link based on role
  const homeLink = isAuthenticated
    ? isOrganizer
      ? "/dashboard"
      : "/events"
    : "/";

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20"
      style={{
        background: "rgba(18, 52, 59, 0.6)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to={homeLink} className="flex items-center gap-2">
          <div
            className="w-10 h-10 rounded-full bg-cover bg-center flex-shrink-0"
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
          {isAuthenticated && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
              {isOrganizer ? "Organizer" : "Attendee"}
            </span>
          )}
        </Link>

        {/* Desktop Navigation - only show for authenticated users */}
        {isAuthenticated && (
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="glass" size="sm" className="gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center">
                    <span className="text-xs font-bold text-primary-foreground">
                      {user?.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span>{user?.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-48 bg-card border-border"
              >
                {/* User name display */}
                <div className="px-2 py-2 border-b border-border">
                  <p className="text-sm font-medium text-foreground">
                    {user?.name}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {user?.role}
                  </p>
                </div>

                {menuItems.map((item, index) => (
                  <DropdownMenuItem key={index} asChild>
                    <Link to={item.href} className="cursor-pointer">
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-destructive"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                to="/about"
                className="text-sm font-medium transition-colors hover:text-primary text-muted-foreground"
              >
                About
              </Link>
              <Button variant="gradient" size="sm" asChild>
                <Link to="/attendee-login">Sign In</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-foreground" />
          ) : (
            <Menu className="w-6 h-6 text-foreground" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-primary/20 p-4"
          style={{
            background: "rgba(18, 52, 59, 0.8)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium ${
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <div className="py-2 border-t border-border">
                  <p className="text-sm font-medium text-foreground">
                    {user?.name}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {user?.role}
                  </p>
                </div>
                {menuItems.map((item, index) => (
                  <Link
                    key={index}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                ))}
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-sm text-destructive text-left flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <Button
                variant="gradient"
                size="sm"
                asChild
                className="justify-start"
              >
                <Link
                  to="/attendee-login"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Navbar;
