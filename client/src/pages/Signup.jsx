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

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateSignUp({ email, password, confirmPassword });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      await signup({ email: email.trim(), password });
      navigate("/onboarding");
    } catch (err) {
      setErrors({ form: err.message });
    }
  }

  return (
    <Card className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="h2">Sign Up</h2>
        <Input 
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        >
          Email
        </Input>

        <Input 
          id="password" 
          type="password" 
          passwordToggle
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        >
          Password
        </Input>

        <Input 
          id="confirm-password" 
          type="password" 
          passwordToggle
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
        >
          Confirm Password
        </Input>
        {errors.form && <p className="text-sm text-red-500">{errors.form}</p>}
  
        <Button type="submit" disabled={loading}>Sign Up</Button>
        <p className="self-center text-gray-400">Already have an account? <Link to="/login" className="underline">Login</Link></p>
      </form>
    </Card>

  );
}

export default Signup;