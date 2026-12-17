import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";

import { validateSignUp } from "../utils/auth";
import { registerUser } from "../lib/api";

function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateSignUp({ email, password, confirmPassword });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      const data = await registerUser({ email, password, confirmPassword });
      login(data);
      navigate("/");
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setLoading(false);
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
        
        <p className="self-end underline"><Link to="" className="underline">Forgot Password?</Link></p>
        <Button disabled={loading}>Sign Up</Button>
        <p className="self-center text-gray-400">Already have an account? <Link to="/login" className="underline">Login</Link></p>
      </form>
    </Card>

  );
}

export default Signup;