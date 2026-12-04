import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Table,
  TableHead,
  TableHeadCell,
  TableBody,
  TableRow,
  TableCell,
  Card,
  Button,
  Alert,
  Badge,
} from "flowbite-react";
import { getCart, updateCartItem, removeCartItem, clearCart } from "../api";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/common/Loading";
import EmptyState from "../components/common/EmptyState";
import ConfirmModal from "../components/common/ConfirmModal";

export default function Cart() {
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState(null);
  const [showClearModal, setShowClearModal] = useState(false);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/cart" }, replace: true });
      return;
    }

    let ignore = false;

    async function loadCart() {
      try {
        const res = await getCart();
        if (!ignore) {
          setCart(res.data?.data || res.data);
          setError(null);
        }
      } catch (err) {
        console.error("Error fetching cart:", err);
        if (!ignore) {
          setError(err.message || "Failed to load shopping cart");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCart();
    return () => {
      ignore = true;
    };
  }, [isAuthenticated, authLoading, navigate]);

  const handleQuantityUpdate = async (itemId, newQuantity, maxStock) => {
    if (newQuantity < 1) return;
    if (maxStock !== undefined && newQuantity > maxStock) {
      setError(`Cannot exceed available inventory (${maxStock} units)`);
      return;
    }

    try {
      setUpdatingId(itemId);
      setError(null);
      const res = await updateCartItem(itemId, newQuantity);
      setCart(res.data?.data || res.data);
    } catch (err) {
      console.error("Error updating item quantity:", err);
      setError(err.message || "Failed to update item quantity");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      setUpdatingId(itemId);
      setError(null);
      const res = await removeCartItem(itemId);
      setCart(res.data?.data || res.data);
    } catch (err) {
      console.error("Error removing item from cart:", err);
      setError(err.message || "Failed to remove item");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmClearCart = async () => {
    try {
      setClearing(true);
      setError(null);
      const res = await clearCart();
      setCart(res.data?.data || res.data);
      setShowClearModal(false);
    } catch (err) {
      console.error("Error clearing cart:", err);
      setError(err.message || "Failed to clear cart");
    } finally {
      setClearing(false);
    }
  };

  if (authLoading || (loading && !cart)) {
    return <Loading message="Retrieving your shopping cart..." />;
  }

  const items = cart?.items || [];
  const total = cart?.total || 0;
  const itemCount = cart?.itemCount || 0;

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Shopping Cart
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {itemCount} {itemCount === 1 ? "item" : "items"} currently selected
          </p>
        </div>
        {items.length > 0 && (
          <Button
            color="red"
            size="xs"
            onClick={() => setShowClearModal(true)}
            className="cursor-pointer self-start sm:self-auto font-semibold"
          >
            Clear Entire Cart
          </Button>
        )}
      </div>

      {error && (
        <Alert color="failure" onDismiss={() => setError(null)}>
          {error}
        </Alert>
      )}

      {items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Looks like you haven't added any products to your shopping cart yet."
          actionLabel="Start Shopping"
          actionLink="/"
          icon={
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
              />
            </svg>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 overflow-x-auto">
            <div className="rounded-2xl border border-gray-100 bg-white shadow-xs overflow-hidden">
              <Table hoverable className="w-full">
                <TableHead className="bg-gray-50! text-gray-700!">
                  <TableRow>
                    <TableHeadCell className="bg-gray-50! text-gray-700!">
                      Product
                    </TableHeadCell>
                    <TableHeadCell className="bg-gray-50! text-gray-700! text-center">
                      Quantity
                    </TableHeadCell>
                    <TableHeadCell className="bg-gray-50! text-gray-700! text-right">
                      Price
                    </TableHeadCell>
                    <TableHeadCell className="bg-gray-50! text-gray-700! text-right">
                      Line Total
                    </TableHeadCell>
                    <TableHeadCell className="bg-gray-50!">
                      <span className="sr-only">Actions</span>
                    </TableHeadCell>
                  </TableRow>
                </TableHead>
                <TableBody className="divide-y divide-gray-100">
                  {items.map((item) => {
                    const prod = item.product || {};
                    const itemId = item._id;
                    const isBusy = updatingId === itemId;
                    const lineTotal = item.lineTotal ?? 0;

                    return (
                      <TableRow
                        key={itemId}
                        className="bg-white hover:bg-gray-50/50"
                      >
                        <TableCell className="whitespace-nowrap font-medium text-gray-900">
                          <div className="flex items-center gap-3">
                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center">
                              {prod.image ? (
                                <img
                                  src={prod.image}
                                  alt={prod.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <span className="text-xs text-gray-300">
                                  No img
                                </span>
                              )}
                            </div>
                            <div className="max-w-xs">
                              <Link
                                to={`/products/${prod._id}`}
                                className="font-bold text-gray-900 hover:text-purple-600 truncate block transition"
                              >
                                {prod.name || "Product"}
                              </Link>
                              {prod.stock !== undefined && (
                                <span className="text-xs text-emerald-600 block mt-0.5 font-medium">
                                  {prod.stock} in stock
                                </span>
                              )}
                            </div>
                          </div>
                        </TableCell>

                        <TableCell className="text-center">
                          <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white">
                            <button
                              type="button"
                              disabled={isBusy || item.quantity <= 1}
                              onClick={() =>
                                handleQuantityUpdate(
                                  itemId,
                                  item.quantity - 1,
                                  prod.stock,
                                )
                              }
                              className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-30 rounded-l-lg transition cursor-pointer font-bold"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-gray-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={
                                isBusy ||
                                (prod.stock !== undefined &&
                                  item.quantity >= prod.stock)
                              }
                              onClick={() =>
                                handleQuantityUpdate(
                                  itemId,
                                  item.quantity + 1,
                                  prod.stock,
                                )
                              }
                              className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-30 rounded-r-lg transition cursor-pointer font-bold"
                            >
                              +
                            </button>
                          </div>
                        </TableCell>

                        <TableCell className="text-right text-sm text-gray-600 font-semibold">
                          ₹{prod.price?.toLocaleString("en-IN")}
                        </TableCell>

                        <TableCell className="text-right text-sm font-extrabold text-gray-900">
                          ₹{lineTotal.toLocaleString("en-IN")}
                        </TableCell>

                        <TableCell className="text-right">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleRemoveItem(itemId)}
                            className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition cursor-pointer"
                            title="Remove item"
                          >
                            <svg
                              className="h-5 w-5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.8}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="lg:col-span-4">
            <Card className="rounded-2xl border border-gray-100 bg-white! shadow-xs sticky top-24">
              <h2 className="text-lg font-extrabold text-gray-900">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal ({itemCount} units)</span>
                  <span className="font-semibold text-gray-900">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Standard Shipping</span>
                  <Badge color="success">Free Delivery</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="font-semibold text-gray-900">₹0</span>
                </div>
              </div>

              <hr className="border-gray-100 my-1" />

              <div className="flex justify-between text-base font-extrabold text-gray-900">
                <span>Total Amount</span>
                <span className="text-2xl text-purple-600 font-black">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

              <Alert color="warning">
                <span className="font-bold block text-xs">Phase 2 Notice</span>
                <span className="text-xs">
                  Checkout and payments are planned for future iterations. Live
                  inventory and cart updates are synchronized.
                </span>
              </Alert>

              <Button color="gray" disabled className="w-full font-semibold">
                Checkout Not Enabled in Starter
              </Button>

              <div className="text-center mt-1">
                <Link
                  to="/"
                  className="text-xs font-bold text-purple-600 hover:text-purple-700"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </Card>
          </div>
        </div>
      )}

      <ConfirmModal
        show={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={handleConfirmClearCart}
        title="Clear Shopping Cart"
        message="Are you sure you want to remove all items from your cart? This cannot be undone."
        confirmText="Yes, Clear Cart"
        confirmColor="red"
        loading={clearing}
      />
    </div>
  );
}
