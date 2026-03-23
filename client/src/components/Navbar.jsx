import { Link, useLocation } from "react-router-dom";
import { Plane, Calendar, List } from "lucide-react";
import { Button } from "../components/ui/button";

const NavBar = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-80 transition-opacity">
            <Plane className="h-6 w-6" />
            <span>TripPlanner</span>
          </Link>
          
          <div className="flex items-center gap-2">
            <Button
              asChild
              variant={isActive("/") ? "default" : "ghost"}
              size="sm"
              className="bg-gray-200 hover:bg-gray-300"
            >
              <Link to="/" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="hidden sm:inline">New Trip</span>
              </Link>
            </Button>
            
            <Button
              asChild
              variant={isActive("/trips") ? "default" : "ghost"}
              size="sm"
              
            >
              <Link to="/trips" className="flex items-center gap-2">
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">My Trips</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
