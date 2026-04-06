import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Link, useNavigate } from "../router";

export default function LoginPage() {
  const { login, isLoading } = useApp();
  const navigate = useNavigate();

  const [tab, setTab] = useState<"login" | "signup">("login");

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Signup form
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPass, setSignupPass] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [signupErrors, setSignupErrors] = useState<Record<string, string>>({});

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const ok = await login(loginEmail, loginPass);
    if (ok) {
      navigate("/profile");
    } else {
      setLoginError(
        "Invalid email or password. Try demo@digicloth.com / demo123",
      );
    }
  };

  const fillDemo = () => {
    setLoginEmail("demo@digicloth.com");
    setLoginPass("demo123");
    setTab("login");
  };

  const fillAdmin = () => {
    setLoginEmail("admin@digicloth.com");
    setLoginPass("admin123");
    setTab("login");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!signupName.trim()) errors.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(signupEmail))
      errors.email = "Valid email required";
    if (signupPass.length < 6)
      errors.password = "Password must be at least 6 characters";
    if (signupPass !== signupConfirm) errors.confirm = "Passwords do not match";
    if (Object.keys(errors).length > 0) {
      setSignupErrors(errors);
      return;
    }
    // Simulate successful signup → auto-login
    login("demo@digicloth.com", "demo123").then(() => navigate("/profile"));
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-12 animate-fadeIn">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/">
            <img
              src="/assets/generated/digicloth-logo-transparent.dim_400x120.png"
              alt="DigiCloth"
              className="h-10 mx-auto object-contain mb-4"
            />
          </Link>
          <p className="text-gray-500 text-sm font-jakarta">
            Your premium fashion destination
          </p>
        </div>

        {/* Demo quick-access */}
        <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 mb-6">
          <p className="text-xs text-gray-600 font-jakarta mb-3 font-medium">
            Quick Demo Access:
          </p>
          <div className="flex gap-2">
            <button
              onClick={fillDemo}
              className="flex-1 py-2 rounded-lg bg-gold text-white text-xs font-semibold font-jakarta hover:bg-gold-dark transition-colors duration-200"
              data-ocid="login.demo.button"
            >
              Demo User Login
            </button>
            <button
              onClick={fillAdmin}
              className="flex-1 py-2 rounded-lg border border-gold text-gold text-xs font-semibold font-jakarta hover:bg-gold hover:text-white transition-all duration-200 flex items-center justify-center gap-1.5"
              data-ocid="login.admin.button"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Admin Login
            </button>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-card p-8">
          {/* Tabs */}
          <div className="flex rounded-xl bg-cream p-1 mb-6">
            <button
              onClick={() => setTab("login")}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold font-jakarta transition-all duration-200 ${
                tab === "login"
                  ? "bg-white text-charcoal shadow-xs"
                  : "text-gray-400 hover:text-gray-600"
              }`}
              data-ocid="login.tab"
            >
              Sign In
            </button>
            <button
              onClick={() => setTab("signup")}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold font-jakarta transition-all duration-200 ${
                tab === "signup"
                  ? "bg-white text-charcoal shadow-xs"
                  : "text-gray-400 hover:text-gray-600"
              }`}
              data-ocid="signup.tab"
            >
              Create Account
            </button>
          </div>

          {tab === "login" ? (
            <form
              onSubmit={handleLogin}
              className="space-y-4"
              data-ocid="login.modal"
            >
              <div>
                <Label htmlFor="login-email" className="font-jakarta text-sm">
                  Email
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="demo@digicloth.com"
                  required
                  className="mt-1 font-jakarta"
                  data-ocid="login.email.input"
                  autoComplete="email"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <Label htmlFor="login-pass" className="font-jakarta text-sm">
                    Password
                  </Label>
                  <button
                    type="button"
                    className="text-xs text-gold hover:underline font-jakarta"
                  >
                    Forgot password?
                  </button>
                </div>
                <Input
                  id="login-pass"
                  type="password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="Enter password"
                  required
                  className="font-jakarta"
                  data-ocid="login.password.input"
                  autoComplete="current-password"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-gold"
                />
                <span className="text-sm text-gray-600 font-jakarta">
                  Remember me
                </span>
              </label>

              {loginError && (
                <p
                  className="text-red-500 text-sm font-jakarta"
                  data-ocid="login.error_state"
                >
                  {loginError}
                </p>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full btn-gold rounded-xl py-2.5 font-semibold font-jakarta"
                data-ocid="login.submit_button"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <svg
                      className="animate-spin w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </Button>

              {/* Social placeholders */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-3 text-gray-400 font-jakarta">
                    or continue with
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  title="Demo only"
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-jakarta text-gray-500 hover:border-gray-300 transition-colors duration-200"
                >
                  Google (Demo)
                </button>
                <button
                  type="button"
                  title="Demo only"
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-jakarta text-gray-500 hover:border-gray-300 transition-colors duration-200"
                >
                  Apple (Demo)
                </button>
              </div>
            </form>
          ) : (
            <form
              onSubmit={handleSignup}
              className="space-y-4"
              data-ocid="signup.modal"
            >
              <div>
                <Label htmlFor="signup-name" className="font-jakarta text-sm">
                  Full Name
                </Label>
                <Input
                  id="signup-name"
                  type="text"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="Alex Johnson"
                  className="mt-1 font-jakarta"
                  data-ocid="signup.name.input"
                  autoComplete="name"
                />
                {signupErrors.name && (
                  <p
                    className="text-red-500 text-xs mt-1 font-jakarta"
                    data-ocid="signup.name_error"
                  >
                    {signupErrors.name}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="signup-email" className="font-jakarta text-sm">
                  Email
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 font-jakarta"
                  data-ocid="signup.email.input"
                  autoComplete="email"
                />
                {signupErrors.email && (
                  <p
                    className="text-red-500 text-xs mt-1 font-jakarta"
                    data-ocid="signup.email_error"
                  >
                    {signupErrors.email}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="signup-pass" className="font-jakarta text-sm">
                  Password
                </Label>
                <Input
                  id="signup-pass"
                  type="password"
                  value={signupPass}
                  onChange={(e) => setSignupPass(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="mt-1 font-jakarta"
                  data-ocid="signup.password.input"
                  autoComplete="new-password"
                />
                {signupErrors.password && (
                  <p
                    className="text-red-500 text-xs mt-1 font-jakarta"
                    data-ocid="signup.password_error"
                  >
                    {signupErrors.password}
                  </p>
                )}
              </div>
              <div>
                <Label
                  htmlFor="signup-confirm"
                  className="font-jakarta text-sm"
                >
                  Confirm Password
                </Label>
                <Input
                  id="signup-confirm"
                  type="password"
                  value={signupConfirm}
                  onChange={(e) => setSignupConfirm(e.target.value)}
                  placeholder="Repeat password"
                  className="mt-1 font-jakarta"
                  data-ocid="signup.confirm.input"
                  autoComplete="new-password"
                />
                {signupErrors.confirm && (
                  <p
                    className="text-red-500 text-xs mt-1 font-jakarta"
                    data-ocid="signup.confirm_error"
                  >
                    {signupErrors.confirm}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                className="w-full btn-gold rounded-xl py-2.5 font-semibold font-jakarta"
                data-ocid="signup.submit_button"
              >
                Create Account
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
