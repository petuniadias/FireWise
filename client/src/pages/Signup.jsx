import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { validateSignUp } from "../utils/auth";
import { useAuthStore } from "../store/useAuthStore";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const signup = useAuthStore((s) => s.signup);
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
    const validationErrors = validateSignUp({ email, password, confirmPassword });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      await signup({ email: email.trim(), password });
      navigate("/onboarding", { replace: true });
    } catch (err) {
      setErrors({ form: err?.message || "Failed to sign up" });
    }
  }

  return (
    <Card className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="h2">Sign Up</h2>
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
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password}</p>
        )}

        <Input
          id="confirm-password"
          type="password"
          passwordToggle
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            clearFieldError("confirmPassword");
          }}
          error={errors.confirmPassword}
        >
          Confirm Password
        </Input>
        {errors.confirmPassword && (
          <p className="text-sm text-red-500">{errors.confirmPassword}</p>
        )}

        {errors.form && <p className="text-sm text-red-500">{errors.form}</p>}

        <Button type="submit" disabled={loading}>
          {loading ? "Signing up..." : "Sign Up"}
        </Button>
        <p className="self-center text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="underline">
            Login
          </Link>
        </p>
      </form>
    </Card>
  );
}

export default Signup;