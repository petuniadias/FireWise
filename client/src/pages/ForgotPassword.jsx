import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { useState } from "react";

import { validateLogin } from "../utils/auth";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateLogin({ email, password });
    setErrors(validationErrors);
  }

  return (
    <Card className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="h2">Forgot Password</h2>

        <Input 
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        >
          Email
        </Input>
        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}

        <Button>Send</Button>
      </form>
    </Card>

  );
}

export default ForgotPassword;