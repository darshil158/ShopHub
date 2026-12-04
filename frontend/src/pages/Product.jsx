import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  Alert,
  Breadcrumb,
  BreadcrumbItem,
  Spinner,
} from "flowbite-react";
import { getProduct, addToCart } from "../api";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    async function loadProductDetails() {
      try {
        const res = await getProduct(id);
        const prodData = res.data?.data || res.data;
        if (!ignore) {
          setProduct(prodData);
          setError(null);
          if (prodData && prodData.stock < 1) {
            setQuantity(0);
          } else {
            setQuantity(1);
          }
        }
      } catch (err) {
        console.error("Error fetching product:", err);
        if (!ignore) {
          setError(err.message || "Product not found or unavailable");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProductDetails();
    return () => {
      ignore = true;
    };
  }, [id, reloadKey]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setReloadKey((prev) => prev + 1);
  };

  const handleQuantityChange = (delta) => {
    if (!product) return;
    const nextVal = quantity + delta;
    if (nextVal >= 1 && nextVal <= product.stock) {
      setQuantity(nextVal);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: `/products/${id}` } });
      return;
    }

    if (!product || product.stock < 1 || quantity < 1) return;

    try {
      setActionLoading(true);
      setError(null);
      setSuccessMessage(null);
      await addToCart(product._id, quantity);
      setSuccessMessage(
        `Added ${quantity} unit(s) of "${product.name}" to your shopping cart!`,
      );
    } catch (err) {
      console.error("Error adding to cart:", err);
      setError(err.message || "Failed to add item to cart");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loading message="Loading product details..." />;

  if (error && !product) {
    return (
      <ErrorMessage
        title="Product Error"
        message={error}
        onRetry={handleRetry}
      />
    );
  }

  const inStock = product?.stock > 0;

  return (
    <div className="space-y-8 pb-16">
      <Breadcrumb aria-label="Product breadcrumb">
        <BreadcrumbItem href="/" as={Link} to="/">
          Home
        </BreadcrumbItem>
        {product?.category && (
          <BreadcrumbItem
            href={`/categories/${product.category._id || product.category}`}
            as={Link}
            to={`/categories/${product.category._id || product.category}`}
          >
            {product.category.name || "Category"}
          </BreadcrumbItem>
        )}
        <BreadcrumbItem>{product?.name}</BreadcrumbItem>
      </Breadcrumb>

      <div className="rounded-3xl bg-white border border-gray-100 shadow-sm p-6 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="aspect-square w-full rounded-2xl bg-gray-50 overflow-hidden flex items-center justify-center border border-gray-100">
            {product?.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            ) : (
              <div className="text-center text-gray-300 p-8">
                <svg
                  className="mx-auto h-24 w-24"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="mt-2 text-sm">No photo available</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {product?.category?.name && (
                  <Badge color="purple" size="sm">
                    {product.category.name}
                  </Badge>
                )}
                {inStock ? (
                  <Badge color="success" size="sm">
                    {product.stock} Units Available
                  </Badge>
                ) : (
                  <Badge color="failure" size="sm">
                    Out of Stock
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                {product?.name}
              </h1>
              <p className="mt-3 text-3xl font-black text-gray-900">
                ₹{product?.price?.toLocaleString("en-IN")}
              </p>
            </div>

            <hr className="border-gray-100" />

            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                Overview
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 whitespace-pre-line">
                {product?.description ||
                  "No detailed specifications provided for this product."}
              </p>
            </div>

            {error && (
              <Alert color="failure" onDismiss={() => setError(null)}>
                {error}
              </Alert>
            )}
            {successMessage && (
              <Alert color="success" onDismiss={() => setSuccessMessage(null)}>
                <div className="flex items-center justify-between">
                  <span>{successMessage}</span>
                  <Link
                    to="/cart"
                    className="ml-4 font-bold underline hover:text-green-800"
                  >
                    Go to Cart →
                  </Link>
                </div>
              </Alert>
            )}

            <div className="space-y-4 pt-4 border-t border-gray-100">
              {inStock ? (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <div className="flex items-center rounded-xl border border-gray-200 bg-white">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1 || actionLoading}
                      className="px-4 py-2.5 text-gray-600 hover:bg-gray-100 disabled:opacity-30 rounded-l-xl transition cursor-pointer font-bold"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-sm font-bold text-gray-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock || actionLoading}
                      className="px-4 py-2.5 text-gray-600 hover:bg-gray-100 disabled:opacity-30 rounded-r-xl transition cursor-pointer font-bold"
                    >
                      +
                    </button>
                  </div>

                  <Button
                    color="purple"
                    size="lg"
                    disabled={actionLoading || quantity < 1}
                    onClick={handleAddToCart}
                    className="flex-1 cursor-pointer font-bold"
                  >
                    {actionLoading && <Spinner size="sm" className="mr-2" />}
                    Add to Shopping Cart
                  </Button>
                </div>
              ) : (
                <Button color="gray" size="lg" disabled className="w-full">
                  Item Currently Unavailable
                </Button>
              )}

              {!isAuthenticated && (
                <p className="text-xs text-center text-gray-500">
                  You will be requested to log in before an item can be added to
                  your account&apos;s cart.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
