// import { Button } from "@/components/ui/button";
import { Search, ShoppingCart } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Search Bar */}
          <div className="flex-1 flex items-center bg-secondary rounded overflow-hidden">
            <input
              type="text"
              placeholder="Type anything and hit search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-secondary text-secondary-foreground placeholder:text-secondary-foreground/70 outline-none border-none text-sm"
            />
            {/* <Button 
              variant="destructive" 
              size="icon" 
              className="h-10 w-12 rounded-none bg-destructive hover:bg-destructive/90"
            >
              <Search className="h-4 w-4" />
            </Button> */}
          </div>

          {/* Action Buttons */}
          {/* <div className="flex items-center gap-2">
            <Button variant="category" className="h-10 px-4">
              By Category
            </Button>
            <Button variant="brand" className="h-10 px-4">
              By Brands
            </Button>
            <Button variant="cart" className="h-10 px-4 gap-2">
              <ShoppingCart className="h-4 w-4" />
              Cart 0
            </Button>
          </div> */}
        </div>
      </div>
    </header>
  );
};
