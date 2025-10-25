import { useState } from "react";
// import { Button } from "@/components/ui/Button.jsx";
import { Minus, Plus, ShoppingCart } from "lucide-react";


export const ProductCard = ({ id, name, brand, price, image, categories, points }) => {
  const [quantity, setQuantity] = useState(1);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow">
      <div className="flex gap-4 p-4">
        {/* Product Image */}
        <div className="relative flex-shrink-0">
          <div className="w-24 h-24 bg-muted rounded flex items-center justify-center overflow-hidden">
            <img src={image} alt={name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -top-2 -left-2 bg-[hsl(var(--points-bg))] text-white text-xs font-bold px-2 py-1 rounded">
            {points} BV Points
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-normal text-muted-foreground">
                  {id} - {name} - <span className="font-semibold">{brand}</span>
                </h3>
                <p className="text-lg font-semibold mt-1">Price ₹ {price}</p>
              </div>
            </div>
            
            {/* Categories */}
            <div className="mt-2 bg-[hsl(var(--tag-bg))] px-3 py-1.5 inline-block rounded">
              <p className="text-xs font-medium text-[hsl(var(--tag-text))] uppercase">
                {categories.join(" | ")}
              </p>
            </div>
          </div>

          {/* Quantity Controls and Add to Cart */}
          {/* <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <Button
                variant="destructive"
                size="icon"
                className="h-8 w-8 rounded"
                onClick={handleDecrease}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <input
                type="text"
                value={quantity}
                readOnly
                className="w-12 h-8 text-center border border-border rounded bg-white"
              />
              <Button
                variant="destructive"
                size="icon"
                className="h-8 w-8 rounded bg-[hsl(var(--destructive))] hover:bg-[hsl(var(--destructive))]/90"
                onClick={handleIncrease}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            
            <Button className="gap-2">
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          </div> */}
        </div>
      </div>
    </div>
  );
};