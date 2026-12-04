import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import RegisterForm from "../components/forms/RegisterForm";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRegister = async (name, email, password) => {
    try {
      setLoading(true);
      setError(null);
      await register(name, email, password);
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Registration error:", err);
      setError(
        err.message || "Registration failed. Please try with another email.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <RegisterForm onSubmit={handleRegister} loading={loading} error={error} />
    </div>
  );
}
