import { users } from "../data/users"

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { validateLogin } from "../utils/auth";
import { useAuth } from "../hooks/useAuth";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateLogin({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (email.trim() === users.email && password === users.password) {
      const { password: _pw, ...safeUser } = users;
      login(safeUser);
      navigate("/game");
    } else {
      setErrors({ email: "Invalid email or password" });
    }
  }

  return (
    <Card className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="h2">Login</h2>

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
          error={errors.email}
        >
          Password
        </Input>
        {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}

        <p className="self-end underline"><Link to="/forgot-password" className="underline">Forgot Password?</Link></p>

        <Button>Log in</Button>

        <p className="self-center text-center text-gray-400">Don't have an account? <Link to="/signup" className="underline">Sign up</Link></p>
      </form>
    </Card>

  );
}

export default Login;