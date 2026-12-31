import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { validateLogin } from "../utils/auth";
import { useAuthStore } from "../store/useAuthStore";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const login = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);

  function clearFieldError(field) {
    setErrors((prev) => {
      if (!prev[field] && !prev.form) return prev;
      const next = { ...prev };
      delete next[field];
      delete next.form;
      return next;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateLogin({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      await login({ email: email.trim(), password });
      navigate("/game", { replace: true });
    } catch (err) {
      setErrors({ form: err?.message || "Failed to log in" });
    }
  }

  return (
    <Card className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="h2">Login</h2>

        <Input
          id="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearFieldError("email");
          }}
          error={errors.email}
        >
          Email
        </Input>
        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}

        <Input
          id="password"
          type="password"
          passwordToggle
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            clearFieldError("password");
          }}
          error={errors.password}
        >
          Password
        </Input>
        {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}

        {errors.form && <p className="text-sm text-red-500">{errors.form}</p>}

        <p className="self-end underline">
          <Link to="/forgot-password" className="underline">Forgot Password?</Link>
        </p>

        <Button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </Button>

        <p className="self-center text-center text-gray-400">
          Don't have an account? <Link to="/signup" className="underline">Sign up</Link>
        </p>
      </form>
    </Card>
  );
}

export default Login;