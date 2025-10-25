import { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { Link,  useNavigate  } from "react-router-dom";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";
import { addtoCart, getCarts, removeCartItem, removeToProducts, getProfile, placeOrder } from "../api/user.api";
import Address from "./Address";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);
  const [purchaseWallet, setPurchaseWallet] = useState(0); 
  const [selectedAddressId, setSelectedAddressId] = useState(null);

   const navigate = useNavigate(); 

  const user = useSelector((state) => state.auth);
  const userId = user?.user?._id;

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await getCarts(userId);
        const items = response?.data?.cart?.items || [];
        setCartItems(items);
        setTotalPrice(response?.data?.totalPrice || 0);
      } catch (error) {
        console.error("Error fetching cart data:", error);
      } finally {
        setLoading(false);
      }
    };
    if (userId) fetchCart();
  }, [userId]);

  const fetchBalance = async () => {
    try {
      const response = await getProfile(userId);
      const walletBalance = response?.data?.data?.wallets?.purchaseWallet || 0;
      setPurchaseWallet(walletBalance);
    } catch (error) {
      console.error("Error fetching user balance:", error);
      setPurchaseWallet(0);
    }
  };

  useEffect(() => {
    if (userId) fetchBalance();
  }, [userId]);

  useEffect(() => {
    const newTotal = cartItems.reduce((acc, item) => acc + (item?.subtotal || 0), 0);
    setTotalPrice(newTotal);
  }, [cartItems]);

  const handleQuantityChange = async (item, delta) => {
    if (!item || !item?.product || typeof item?.quantity === "undefined") return;
    if (item.quantity <= 1 && delta < 0) return;

    try {
      const updatedItem = { productId: item.product._id, quantity: delta, userId };
      await addtoCart(updatedItem);
      const response = await getCarts(userId);
      setCartItems(response?.data?.cart?.items || []);
    } catch (error) {
      console.error("Error updating cart quantity:", error);
    }
  };

  const handleDecreaseQuantity = async (item) => {
    if (!item || !item?.product || typeof item?.quantity === "undefined") return;
    if (item.quantity <= 1) return;

    try {
      const updatedItem = { productId: item.product._id, quantity: 1, userId };
      await removeToProducts(updatedItem);
      const response = await getCarts(userId);
      setCartItems(response?.data?.cart?.items || []);
    } catch (error) {
      console.error("Error updating cart quantity:", error);
    }
  };

  const handleRemove = async (productId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to remove this item from your cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await removeCartItem({ productId, userId });
          const response = await getCarts(userId);
          setCartItems(response?.data?.cart?.items || []);
          Swal.fire({ title: "Removed!", text: "Item removed from your cart.", icon: "success", confirmButtonColor: "#90479B" });
        } catch (error) {
          Swal.fire({ title: "Error", text: "Failed to remove item. Please try again.", icon: "error", confirmButtonColor: "#90479B" });
        }
      }
    });
  };

  const gstAmount = cartItems.reduce((totalGST, item) => {
    const gstRate = item?.product?.gst || 0;
    const subtotal = item?.subtotal || 0;
    return totalGST + (subtotal * gstRate) / 100;
  }, 0);

  const finalTotalAmonut = totalPrice;

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      Swal.fire({
        title: "No Address Selected",
        text: "Please select an address before checkout.",
        icon: "warning",
        confirmButtonColor: "#90479B",
      });
      return;
    }

    const orderData = {
      userId,
      items: cartItems.map(item => ({ productId: item.product._id, quantity: item.quantity })),
      totalAmount: finalTotalAmonut,
      couponCode: appliedCoupon,
      addressId: selectedAddressId
    };

    try {
      const response = await placeOrder(orderData);
      if (response?.data?.success) {
        Swal.fire({ title: "Order Placed!", text: "Your order has been successfully placed.", icon: "success", confirmButtonColor: "#90479B" });
        setCartItems([]);
        navigate('/user-dashboard/order-history');
      } else throw new Error("Failed to place order");
    } catch (error) {
      console.error(error);
      Swal.fire({ title: "Error", text: "Something went wrong. Please try again.", icon: "error", confirmButtonColor: "#90479B" });
    }
  };

  if (!userId) {
    return (
      <div className="p-10 min-h-52 text-center flex items-center justify-center text-xl font-medium tracking-wider">
        Your cart is empty. <Link to="/login" className="text-blue-600"> Login </Link> to continue shopping.
      </div>
    );
  }

  return (
    <div className="px-5 lg:px-10 py-24 flex flex-col gap-6 lg:flex-row">
      <div className="lg:w-3/4 h-fit border p-4 shadow-md rounded-lg bg-white">
        <h2 className="text-xl lg:text-2xl font-semibold mb-4">Shopping Cart</h2>
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : cartItems?.length === 0 ? (
          <div className="flex justify-center items-center py-10">
            <p className="text-center text-lg text-gray-600 font-semibold">Your cart is empty.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="border-b">
                  <th className="py-3 font-semibold">Product</th>
                  <th className="py-3 font-semibold">Price</th>
                  <th className="py-3 font-semibold">Quantity</th>
                  <th className="py-3 font-semibold">Subtotal</th>
                  <th className="py-3 font-semibold">Delete</th>
                </tr>
              </thead>
              <tbody>
                {cartItems?.map((item) => (
                  <tr key={item.id} className="border-b text-sm lg:text-base">
                    <td className="flex items-center gap-3 py-3">
                      {item?.product?.images?.length > 0 && (
                        <div className="w-10 h-10 border lg:w-12 lg:h-12 rounded-lg">
                          <img src={item?.product?.images[0]} alt={item?.name} className="w-full h-full object-cover" />
                        </div>
                      )}
                      {item?.product?.name}
                    </td>
                    <td>₹{item?.product?.dp}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button className="px-2 py-1 border rounded-lg" onClick={() => handleDecreaseQuantity(item)}>−</button>
                        {item?.quantity}
                        <button className="px-2 py-1 border rounded-lg" onClick={() => handleQuantityChange(item, 1)}>+</button>
                      </div>
                    </td>
                    <td>₹{item?.subtotal.toFixed(2)}</td>
                    <td>
                      <button onClick={() => handleRemove(item?.product?._id)} className="text-red-500">
                        <FiTrash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ✅ Correct props passed here */}
      <Address selectedAddress={selectedAddressId} setSelectedAddress={setSelectedAddressId} />

      <div className="lg:w-1/4 h-fit bg-gray-100 p-5 flex flex-col gap-2 shadow-md rounded-lg lg:sticky lg:top-5">
        <h3 className="text-lg font-medium mb-4">Cart Total</h3>
        <div className="border-t pt-3">
          <div className="flex items-center justify-between">
            <p className="text-lg font-medium">SubTotal:</p>
            <p className="text-lg font-medium">₹{totalPrice?.toFixed(2)}</p>
          </div>
        </div>
        <div className="border-t">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">GST Amount :</p>
            <p className="text-sm">₹ {gstAmount?.toFixed(2)}</p>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Wallet Amount:</p>
            <p className="text-sm">₹ {purchaseWallet?.toFixed(2)}</p>
          </div>
        </div>
        <div className="border-t pt-3">
          <div className="flex items-center justify-between">
            <p className="text-lg font-medium">Total:</p>
            <p className="text-lg font-medium">₹{finalTotalAmonut?.toFixed(2)}</p>
          </div>
        </div>
        <div className="w-full flex items-center justify-center">
          <button
            className={`w-full px-8 mt-4 text-center py-2 rounded-lg ${cartItems?.length === 0 ? "bg-gray-500 cursor-not-allowed" : "btn-primary text-white hover:bg-bg-color"}`}
            onClick={handlePlaceOrder}
            disabled={cartItems?.length === 0}
          >
            {cartItems?.length === 0 ? "CART IS EMPTY" : "PLACE ORDER"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
