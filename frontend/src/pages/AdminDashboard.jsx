import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  getAdminProfile,
  getCategories,
  getProducts,
  createCategory,
  updateCategory,
  deleteCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api";
import Loading from "../components/common/Loading";
import ConfirmModal from "../components/common/ConfirmModal";

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-gray-700";
const inputClass =
  "block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-200";
const purpleBtn =
  "inline-flex items-center justify-center rounded-lg bg-purple-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer";
const grayBtn =
  "inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer";
const smallPurpleBtn =
  "rounded-md bg-purple-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-800 cursor-pointer";
const smallRedBtn =
  "rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer";
const thClass =
  "px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-700";
const tdClass = "px-6 py-4 text-sm";

function Spinner() {
  return (
    <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
  );
}

function PopupBox({ show, title, onClose, widthClass, children }) {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className={`max-h-[90vh] w-full overflow-y-auto rounded-2xl bg-white shadow-xl ${widthClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-2xl leading-none text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            &times;
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const [newCat, setNewCat] = useState({
    name: "",
    description: "",
    image: "",
  });
  const [creatingCat, setCreatingCat] = useState(false);

  const [newProd, setNewProd] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    image: "",
  });
  const [creatingProd, setCreatingProd] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);
  const [productEditForm, setProductEditForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    image: "",
  });
  const [savingProduct, setSavingProduct] = useState(false);

  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryEditForm, setCategoryEditForm] = useState({
    name: "",
    description: "",
    image: "",
  });
  const [savingCategory, setSavingCategory] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      setError(null);

      const profileRes = await getAdminProfile();
      setAdmin(profileRes.data?.data || profileRes.data);

      const [catRes, prodRes] = await Promise.all([
        getCategories(),
        getProducts(),
      ]);

      const cats = catRes.data?.data || catRes.data || [];
      const prods = prodRes.data?.data || prodRes.data || [];
      setCategories(cats);
      setProducts(prods);

      if (cats.length > 0) {
        setNewProd((p) => (p.category ? p : { ...p, category: cats[0]._id }));
      }
    } catch (err) {
      console.error("Admin authentication error:", err);
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUser");
      navigate("/admin/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login");
      return;
    }

    let ignore = false;

    async function loadInitialAdminData() {
      try {
        const profileRes = await getAdminProfile();
        const [catRes, prodRes] = await Promise.all([
          getCategories(),
          getProducts(),
        ]);

        if (!ignore) {
          const cats = catRes.data?.data || catRes.data || [];
          const prods = prodRes.data?.data || prodRes.data || [];
          setAdmin(profileRes.data?.data || profileRes.data);
          setCategories(cats);
          setProducts(prods);
          setError(null);
          if (cats.length > 0) {
            setNewProd((p) =>
              p.category ? p : { ...p, category: cats[0]._id },
            );
          }
        }
      } catch (err) {
        console.error("Admin authentication error:", err);
        if (!ignore) {
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminUser");
          navigate("/admin/login");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadInitialAdminData();
    return () => {
      ignore = true;
    };
  }, [navigate]);

  const handleAdminLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin/login");
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!newCat.name.trim()) return;

    try {
      setCreatingCat(true);
      setError(null);
      setMessage(null);
      await createCategory(newCat);
      setMessage(`Category "${newCat.name}" created successfully!`);
      setNewCat({ name: "", description: "", image: "" });
      await fetchAdminData();
    } catch (err) {
      setError(err.message || "Failed to create category");
    } finally {
      setCreatingCat(false);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!newProd.name.trim() || !newProd.category || !newProd.price) return;

    try {
      setCreatingProd(true);
      setError(null);
      setMessage(null);
      await createProduct({
        ...newProd,
        price: Number(newProd.price),
        stock: Number(newProd.stock || 0),
      });
      setMessage(`Product "${newProd.name}" created successfully!`);
      setNewProd({
        name: "",
        category: categories[0]?._id || "",
        price: "",
        stock: "",
        description: "",
        image: "",
      });
      await fetchAdminData();
    } catch (err) {
      setError(err.message || "Failed to create product");
    } finally {
      setCreatingProd(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      setError(null);
      setMessage(null);
      if (deleteTarget.type === "category") {
        await deleteCategory(deleteTarget.id);
        setMessage(`Category "${deleteTarget.name}" deleted.`);
      } else {
        await deleteProduct(deleteTarget.id);
        setMessage(`Product "${deleteTarget.name}" deleted.`);
      }
      setDeleteTarget(null);
      await fetchAdminData();
    } catch (err) {
      setError(
        deleteTarget.type === "category"
          ? "Cannot delete category (products may still be referencing it)."
          : err.message || "Failed to delete item.",
      );
      setDeleteTarget(null);
    }
  };

  const handleStartEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductEditForm({
      name: prod.name || "",
      category: prod.category?._id || prod.category || categories[0]?._id || "",
      price: prod.price !== undefined ? prod.price : "",
      stock: prod.stock !== undefined ? prod.stock : "",
      description: prod.description || "",
      image: prod.image || "",
    });
  };

  const handleSaveProductEdit = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    if (
      !productEditForm.name.trim() ||
      !productEditForm.category ||
      productEditForm.price === ""
    ) {
      setError("Product name, category, and price are required.");
      return;
    }

    try {
      setSavingProduct(true);
      setError(null);
      setMessage(null);
      await updateProduct(editingProduct._id, {
        ...productEditForm,
        price: Number(productEditForm.price),
        stock: Number(productEditForm.stock || 0),
      });
      setMessage(`Product "${productEditForm.name}" updated successfully!`);
      setEditingProduct(null);
      await fetchAdminData();
    } catch (err) {
      setError(err.message || "Failed to update product");
    } finally {
      setSavingProduct(false);
    }
  };

  const handleStartEditCategory = (cat) => {
    setEditingCategory(cat);
    setCategoryEditForm({
      name: cat.name || "",
      description: cat.description || "",
      image: cat.image || "",
    });
  };

  const handleSaveCategoryEdit = async (e) => {
    e.preventDefault();
    if (!editingCategory) return;
    if (!categoryEditForm.name.trim()) {
      setError("Category name is required.");
      return;
    }

    try {
      setSavingCategory(true);
      setError(null);
      setMessage(null);
      await updateCategory(editingCategory._id, categoryEditForm);
      setMessage(`Category "${categoryEditForm.name}" updated successfully!`);
      setEditingCategory(null);
      await fetchAdminData();
    } catch (err) {
      setError(err.message || "Failed to update category");
    } finally {
      setSavingCategory(false);
    }
  };

  if (loading) return <Loading message="Loading Admin Management Console..." />;

  return (
    <div className="space-y-10 pb-16">
      <div className="rounded-3xl bg-gray-900 p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-block rounded-md bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
              Administrator Session Active
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
              ShopHub Management Console
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Authenticated Admin :{" "}
              <span className="font-semibold text-white">{admin?.name}</span> (
              {admin?.email})
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100"
            >
              Live HomePage
            </Link>
            <button
              onClick={handleAdminLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>

      {message && (
        <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <span>{message}</span>
          <button
            onClick={() => setMessage(null)}
            className="text-xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>
      )}
      {error && (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <span>{error}</span>
          <button
            onClick={() => setError(null)}
            className="text-xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Total Catalog Categories
          </span>
          <span className="mt-2 block text-4xl font-black text-gray-900">
            {categories.length}
          </span>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Total Active Products
          </span>
          <span className="mt-2 block text-4xl font-black text-gray-900">
            {products.length}
          </span>
        </div>
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-black tracking-tight text-gray-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100 text-sm text-purple-700">
                📁
              </span>
              Category Management
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">
              Organize and manage store catalog categories
            </p>
          </div>
          <span className="rounded-md bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-800">
            {categories.length}{" "}
            {categories.length === 1 ? "Category" : "Categories"} Total
          </span>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 border-b border-gray-100 pb-3">
            <h3 className="text-base font-bold text-gray-900">
              Add New Category
            </h3>
            <p className="text-xs text-gray-400">
              Fill details horizontally to register a new store category
            </p>
          </div>

          <form onSubmit={handleCreateCategory} className="space-y-4">
            <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-3">
              <div>
                <label htmlFor="cat-name" className={labelClass}>
                  Category Name
                </label>
                <input
                  id="cat-name"
                  type="text"
                  required
                  placeholder="e.g. Smart Wearables"
                  value={newCat.name}
                  onChange={(e) =>
                    setNewCat({ ...newCat, name: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cat-desc" className={labelClass}>
                  Description
                </label>
                <input
                  id="cat-desc"
                  type="text"
                  placeholder="Brief description..."
                  value={newCat.description}
                  onChange={(e) =>
                    setNewCat({ ...newCat, description: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cat-image" className={labelClass}>
                  Image URL
                </label>
                <input
                  id="cat-image"
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={newCat.image}
                  onChange={(e) =>
                    setNewCat({ ...newCat, image: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={creatingCat}
                className={purpleBtn}
              >
                {creatingCat && <Spinner />}+ Create Category
              </button>
            </div>
          </form>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-4">
            <h3 className="text-base font-bold text-gray-900">
              Active Categories ({categories.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className={thClass}>Category</th>
                  <th className={thClass}>Slug</th>
                  <th className={thClass}>Description</th>
                  <th className={`${thClass} text-right`}>Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categories.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-6 text-center text-sm text-gray-500"
                    >
                      No categories created yet. Add your first category using
                      the form above.
                    </td>
                  </tr>
                ) : (
                  categories.map((c) => (
                    <tr key={c._id} className="hover:bg-gray-50">
                      <td className={`${tdClass} font-bold text-gray-900`}>
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-purple-100 bg-purple-50 text-xs font-bold text-purple-600">
                            {c.image ? (
                              <img
                                src={c.image}
                                alt={c.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              c.name.slice(0, 2).toUpperCase()
                            )}
                          </div>
                          <span>{c.name}</span>
                        </div>
                      </td>
                      <td
                        className={`${tdClass} font-mono text-xs text-gray-400`}
                      >
                        {c.slug}
                      </td>
                      <td
                        className={`${tdClass} max-w-xs truncate text-xs text-gray-600`}
                      >
                        {c.description || (
                          <span className="italic text-gray-300">
                            No description
                          </span>
                        )}
                      </td>
                      <td className={`${tdClass} text-right`}>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleStartEditCategory(c)}
                            className={smallPurpleBtn}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() =>
                              setDeleteTarget({
                                type: "category",
                                id: c._id,
                                name: c.name,
                              })
                            }
                            className={smallRedBtn}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="space-y-6 border-t border-gray-100 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-black tracking-tight text-gray-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-sm text-emerald-700">
                📦
              </span>
              Product Management
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">
              Add products, configure inventory, and manage catalog items
            </p>
          </div>
          <span className="rounded-md bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-800">
            {products.length} {products.length === 1 ? "Product" : "Products"}{" "}
            Active
          </span>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 border-b border-gray-100 pb-3">
            <h3 className="text-base font-bold text-gray-900">
              Add New Product
            </h3>
            <p className="text-xs text-gray-400">
              Enter product attributes in the fields below
            </p>
          </div>

          <form onSubmit={handleCreateProduct} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="prod-name" className={labelClass}>
                  Product Name
                </label>
                <input
                  id="prod-name"
                  type="text"
                  required
                  placeholder="e.g. 4K OLED Monitor"
                  value={newProd.name}
                  onChange={(e) =>
                    setNewProd({ ...newProd, name: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="prod-category" className={labelClass}>
                  Category
                </label>
                <select
                  id="prod-category"
                  required
                  value={newProd.category}
                  onChange={(e) =>
                    setNewProd({ ...newProd, category: e.target.value })
                  }
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="prod-price" className={labelClass}>
                  Price (₹)
                </label>
                <input
                  id="prod-price"
                  type="number"
                  min="0"
                  required
                  placeholder="2499"
                  value={newProd.price}
                  onChange={(e) =>
                    setNewProd({ ...newProd, price: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="prod-stock" className={labelClass}>
                  Stock Inventory
                </label>
                <input
                  id="prod-stock"
                  type="number"
                  min="0"
                  required
                  placeholder="25"
                  value={newProd.stock}
                  onChange={(e) =>
                    setNewProd({ ...newProd, stock: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div>
                <label htmlFor="prod-image" className={labelClass}>
                  Image URL
                </label>
                <input
                  id="prod-image"
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={newProd.image}
                  onChange={(e) =>
                    setNewProd({ ...newProd, image: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="prod-desc" className={labelClass}>
                  Product Description
                </label>
                <input
                  id="prod-desc"
                  type="text"
                  placeholder="Detailed technical specifications..."
                  value={newProd.description}
                  onChange={(e) =>
                    setNewProd({ ...newProd, description: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col items-end gap-2 pt-2">
              <button
                type="submit"
                disabled={creatingProd || categories.length === 0}
                className={`${purpleBtn} px-8`}
              >
                {creatingProd && <Spinner />}+ Create Catalog Product
              </button>
              {categories.length === 0 && (
                <p className="text-xs text-red-500">Create a category first.</p>
              )}
            </div>
          </form>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-4">
            <h3 className="text-base font-bold text-gray-900">
              Active Products ({products.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className={thClass}>Product</th>
                  <th className={thClass}>Category</th>
                  <th className={thClass}>Price</th>
                  <th className={thClass}>Stock Inventory</th>
                  <th className={`${thClass} text-right`}>Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-6 text-center text-sm text-gray-500"
                    >
                      No products found. Create your first product above.
                    </td>
                  </tr>
                ) : (
                  products.map((p) => {
                    const catName =
                      categories.find(
                        (c) => c._id === (p.category?._id || p.category),
                      )?.name ||
                      p.category?.name ||
                      "General";
                    return (
                      <tr key={p._id} className="hover:bg-gray-50">
                        <td className={tdClass}>
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                              {p.image ? (
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <span className="text-xs text-gray-300">
                                  No img
                                </span>
                              )}
                            </div>
                            <span className="font-bold text-gray-900">
                              {p.name}
                            </span>
                          </div>
                        </td>
                        <td className={tdClass}>
                          <span className="rounded-md bg-purple-100 px-2 py-0.5 text-xs font-semibold text-purple-800">
                            {catName}
                          </span>
                        </td>
                        <td
                          className={`${tdClass} font-semibold text-gray-800`}
                        >
                          ₹{p.price?.toLocaleString("en-IN")}
                        </td>
                        <td className={tdClass}>
                          {p.stock > 0 ? (
                            <span className="rounded-md bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                              {p.stock} units
                            </span>
                          ) : (
                            <span className="rounded-md bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-800">
                              0 units (Out of stock)
                            </span>
                          )}
                        </td>
                        <td className={`${tdClass} text-right`}>
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleStartEditProduct(p)}
                              className={smallPurpleBtn}
                            >
                              Edit
                            </button>
                            <button
                              onClick={() =>
                                setDeleteTarget({
                                  type: "product",
                                  id: p._id,
                                  name: p.name,
                                })
                              }
                              className={smallRedBtn}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <PopupBox
        show={!!editingProduct}
        title={`Edit Product: ${editingProduct?.name}`}
        widthClass="max-w-2xl"
        onClose={() => setEditingProduct(null)}
      >
        <form onSubmit={handleSaveProductEdit} className="space-y-4">
          <div>
            <label htmlFor="edit-prod-name" className={labelClass}>
              Product Name *
            </label>
            <input
              id="edit-prod-name"
              type="text"
              required
              value={productEditForm.name}
              onChange={(e) =>
                setProductEditForm({ ...productEditForm, name: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="edit-prod-cat" className={labelClass}>
              Category *
            </label>
            <select
              id="edit-prod-cat"
              required
              value={productEditForm.category}
              onChange={(e) =>
                setProductEditForm({
                  ...productEditForm,
                  category: e.target.value,
                })
              }
              className={inputClass}
            >
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="edit-prod-price" className={labelClass}>
                Price (₹)
              </label>
              <input
                id="edit-prod-price"
                type="number"
                min="0"
                step="0.01"
                required
                value={productEditForm.price}
                onChange={(e) =>
                  setProductEditForm({
                    ...productEditForm,
                    price: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="edit-prod-stock" className={labelClass}>
                Stock Quantity
              </label>
              <input
                id="edit-prod-stock"
                type="number"
                min="0"
                required
                value={productEditForm.stock}
                onChange={(e) =>
                  setProductEditForm({
                    ...productEditForm,
                    stock: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="edit-prod-image" className={labelClass}>
              Image URL
            </label>
            <input
              id="edit-prod-image"
              type="url"
              value={productEditForm.image}
              onChange={(e) =>
                setProductEditForm({
                  ...productEditForm,
                  image: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="edit-prod-desc" className={labelClass}>
              Description
            </label>
            <textarea
              id="edit-prod-desc"
              rows={3}
              value={productEditForm.description}
              onChange={(e) =>
                setProductEditForm({
                  ...productEditForm,
                  description: e.target.value,
                })
              }
              className={inputClass}
            ></textarea>
          </div>

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => setEditingProduct(null)}
              className={grayBtn}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingProduct}
              className={purpleBtn}
            >
              {savingProduct && <Spinner />}
              Save Product Changes
            </button>
          </div>
        </form>
      </PopupBox>

      <PopupBox
        show={!!editingCategory}
        title={`Edit Category: ${editingCategory?.name}`}
        widthClass="max-w-lg"
        onClose={() => setEditingCategory(null)}
      >
        <form onSubmit={handleSaveCategoryEdit} className="space-y-4">
          <div>
            <label htmlFor="edit-cat-name" className={labelClass}>
              Category Name *
            </label>
            <input
              id="edit-cat-name"
              type="text"
              required
              value={categoryEditForm.name}
              onChange={(e) =>
                setCategoryEditForm({
                  ...categoryEditForm,
                  name: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="edit-cat-desc" className={labelClass}>
              Description
            </label>
            <textarea
              id="edit-cat-desc"
              rows={3}
              value={categoryEditForm.description}
              onChange={(e) =>
                setCategoryEditForm({
                  ...categoryEditForm,
                  description: e.target.value,
                })
              }
              className={inputClass}
            ></textarea>
          </div>

          <div>
            <label htmlFor="edit-cat-image" className={labelClass}>
              Image URL
            </label>
            <input
              id="edit-cat-image"
              type="url"
              value={categoryEditForm.image}
              onChange={(e) =>
                setCategoryEditForm({
                  ...categoryEditForm,
                  image: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => setEditingCategory(null)}
              className={grayBtn}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingCategory}
              className={purpleBtn}
            >
              {savingCategory && <Spinner />}
              Save Category Changes
            </button>
          </div>
        </form>
      </PopupBox>

      <ConfirmModal
        show={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title={`Delete ${deleteTarget?.type === "category" ? "Category" : "Product"}`}
        message={`Are you sure you want to permanently delete "${deleteTarget?.name}"?`}
        confirmText="Confirm Delete"
        confirmColor="red"
      />
    </div>
  );
}
