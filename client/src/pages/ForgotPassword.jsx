import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { useState } from "react";

import { validateLogin } from "../utils/auth";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // There is no password here, so only the email error matters.
    const { email: emailError } = validateLogin({ email });
    setErrors(emailError ? { email: emailError } : {});
    setNotice(!emailError);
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

        {notice && <p className="text-sm">Password recovery is not available yet.</p>}

        <Button type="submit">Send</Button>
      </form>
    </Card>

  );
}

export default ForgotPassword;