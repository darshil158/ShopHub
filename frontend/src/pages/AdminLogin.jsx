import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Label, TextInput, Button, Alert, Spinner } from "flowbite-react";
import { adminLogin } from "../api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "admin@example.com",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.email || !formData.password) {
      setError("Please provide both administrator email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await adminLogin({
        email: formData.email.trim(),
        password: formData.password,
      });

      const token = res.data?.token;
      const adminData = res.data?.data;

      if (token) {
        localStorage.setItem("adminToken", token);
        localStorage.setItem("adminUser", JSON.stringify(adminData));
        navigate("/admin/dashboard");
      }
    } catch (err) {
      console.error("Admin login error:", err);
      setError(err.message || "Invalid administrator credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md rounded-3xl bg-white! border border-gray-100 shadow-lg p-2 sm:p-4">
        <div className="text-center mb-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-900 text-white font-bold text-2xl shadow-xs mb-3">
            🛡️
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
            Admin Portal
          </h2>
          <p className="mt-1 text-xs uppercase tracking-wider text-purple-600 font-bold">
            Catalog Management Login
          </p>
        </div>

        {error && (
          <Alert color="failure" className="mb-2">
            <span className="font-semibold">{error}</span>
          </Alert>
        )}

        <div className="rounded-xl bg-purple-50/60 border border-purple-100 p-3.5 mb-2 text-xs text-purple-900">
          <span className="font-bold block mb-1">Demo Admin Account:</span>
          <div>
            Email:{" "}
            <code className="font-mono font-semibold">test@gmail.com</code>
          </div>
          <div>
            Password: <code className="font-mono font-semibold">test123!</code>
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <div className="mb-2 block">
              <Label
                htmlFor="admin-email"
                className="text-gray-700 font-semibold text-xs uppercase tracking-wider"
              >
                Admin Email
              </Label>
            </div>
            <TextInput
              id="admin-email"
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@example.com"
              className="text-gray-900"
            />
          </div>

          <div>
            <div className="mb-2 block">
              <Label
                htmlFor="admin-password"
                className="text-gray-700 font-semibold text-xs uppercase tracking-wider"
              >
                Admin Password
              </Label>
            </div>
            <TextInput
              id="admin-password"
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="text-gray-900"
            />
          </div>

          <Button
            type="submit"
            color="dark"
            disabled={loading}
            className="w-full cursor-pointer font-bold mt-2"
          >
            {loading && <Spinner size="sm" className="mr-2" />}
            Authenticate Admin
          </Button>
        </form>
      </Card>
    </div>
  );
}
