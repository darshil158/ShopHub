import { useState } from "react";
import { Card, Label, TextInput, Button, Alert, Spinner } from "flowbite-react";
import { Link } from "react-router-dom";

export default function RegisterForm({ onSubmit, loading, error }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [localError, setLocalError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError(null);

    const { name, email, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !password) {
      setLocalError("Please complete all required fields.");
      return;
    }

    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters in length.");
      return;
    }

    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    onSubmit(name.trim(), email.trim(), password);
  };

  const displayError = localError || error;

  return (
    <Card className="max-w-md w-full rounded-3xl bg-white! border border-gray-100 shadow-md p-2 sm:p-4">
      <div className="text-center mb-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white font-extrabold text-2xl mb-3 shadow-xs">
          S
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
          Create ShopHub Account
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Join thousands of tech enthusiasts shopping everyday
        </p>
      </div>

      {displayError && (
        <Alert color="failure" className="mb-2">
          <span className="font-semibold">{displayError}</span>
        </Alert>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <div className="mb-2 block">
            <Label
              htmlFor="name"
              className="text-gray-700 font-semibold text-xs uppercase tracking-wider"
            >
              Full Name
            </Label>
          </div>
          <TextInput
            id="name"
            name="name"
            type="text"
            placeholder="Rahul Sharma"
            required
            value={formData.name}
            onChange={handleChange}
            className="text-gray-900"
          />
        </div>

        <div>
          <div className="mb-2 block">
            <Label
              htmlFor="email"
              className="text-gray-700 font-semibold text-xs uppercase tracking-wider"
            >
              Email Address
            </Label>
          </div>
          <TextInput
            id="email"
            name="email"
            type="email"
            placeholder="rahul@example.com"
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
              Password (min. 6 characters)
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

        <div>
          <div className="mb-2 block">
            <Label
              htmlFor="confirmPassword"
              className="text-gray-700 font-semibold text-xs uppercase tracking-wider"
            >
              Confirm Password
            </Label>
          </div>
          <TextInput
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            required
            value={formData.confirmPassword}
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
          Create Account
        </Button>
      </form>

      <div className="text-center text-xs text-gray-500 mt-4 pt-5 border-t border-gray-100">
        Already registered with us?{" "}
        <Link
          to="/login"
          className="font-bold text-purple-600 hover:text-purple-700"
        >
          Sign in here
        </Link>
      </div>
    </Card>
  );
}
