import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

import { Link } from "react-router-dom";
import { useState } from "react";

import { validateSignUp } from "../utils/auth";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateSignUp({ email, password, confirmPassword});
    setErrors(validationErrors);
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
        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}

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
        {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}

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
        {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword}</p>}
        
        <p className="self-end underline"><Link to="" className="underline">Forgot Password?</Link></p>
        <Button>Sign Up</Button>
        <p className="self-center text-gray-400">Already have an account? <Link to="/login" className="underline">Login</Link></p>
      </form>
    </Card>

  );
}

export default Signup;