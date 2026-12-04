import { useState } from "react";
import { Card, Label, TextInput, Button, Alert, Spinner } from "flowbite-react";
import { Link } from "react-router-dom";

export default function LoginForm({ onSubmit, loading, error }) {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData.email.trim(), formData.password);
  };

  return (
    <Card className="max-w-md w-full rounded-3xl bg-white! border border-gray-100 shadow-md p-2 sm:p-4">
      <div className="text-center mb-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white font-extrabold text-2xl mb-3 shadow-xs">
          S
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
          Sign In to ShopHub
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Access your personal shopping cart and order status
        </p>
      </div>

      {error && (
        <Alert color="failure" className="mb-2">
          <span className="font-semibold">{error}</span>
        </Alert>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <div className="mb-2 block">
            <Label
              htmlFor="email"
              className="text-gray-700 font-semibold text-xs uppercase tracking-wider"
            >
              Your Email Address
            </Label>
          </div>
          <TextInput
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            required
            value={formData.email}
            onChange={handleChange}
            className="text-gray-900"
          />
        </div>

        <div>
          <div className="mb-2 block">
            <Label
              htmlFor="password"
              className="text-gray-700 font-semibold text-xs uppercase tracking-wider"
            >
              Your Password
            </Label>
          </div>
          <TextInput
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            value={formData.password}
            onChange={handleChange}
            className="text-gray-900"
          />
        </div>

        <Button
          type="submit"
          color="purple"
          disabled={loading}
          className="w-full cursor-pointer font-bold mt-2"
        >
          {loading && <Spinner size="sm" className="mr-2" />}
          Sign In
        </Button>
      </form>

      <div className="text-center text-xs text-gray-500 mt-4 pt-5 border-t border-gray-100">
        Don&apos;t have an account yet?{" "}
        <Link
          to="/register"
          className="font-bold text-purple-600 hover:text-purple-700"
        >
          Create an account
        </Link>
      </div>
    </Card>
  );
}
