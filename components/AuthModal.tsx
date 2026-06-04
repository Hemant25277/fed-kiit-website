"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Eye, EyeOff, ArrowRight } from "lucide-react";
import { toast } from "sonner";

type AuthMode = "login" | "signup" | "forgot";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleClose = () => {
    // Reset state on close
    setMode("login");
    setEmail("");
    setPassword("");
    setName("");
    setError("");
    setSuccess(false);
    setShowPassword(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);

      if (mode === "login") {
        if (password === "wrong") {
          setError("Incorrect password.");
        } else if (password.length < 6) {
          setError("Password must be at least 6 characters.");
        } else {
          // Success
          if (onLoginSuccess) onLoginSuccess();
          toast.success("Successfully logged in!");
          handleClose();
        }
      } else if (mode === "signup") {
        if (password.length < 6) {
          setError("Password must be at least 6 characters.");
        } else {
          // Success
          if (onLoginSuccess) onLoginSuccess();
          toast.success("Account created successfully!");
          handleClose();
        }
      } else if (mode === "forgot") {
        if (!email.includes("@")) {
          setError("Please enter a valid email address.");
        } else {
          setSuccess(true);
          toast.success("Password reset link sent to your email!");
        }
      }
    }, 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-md pointer-events-auto overflow-hidden relative"
              style={{
                background: "rgba(10, 14, 28, 0.7)",
                backdropFilter: "blur(40px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "24px",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(242, 101, 34, 0.1)",
              }}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors z-50"
              >
                <X size={20} />
              </button>

              {/* Decorative Glow */}
              <div
                className="absolute -top-32 -right-32 w-64 h-64 rounded-full opacity-20 pointer-events-none"
                style={{
                  background: "radial-gradient(circle, #F26522 0%, transparent 70%)",
                  filter: "blur(40px)",
                }}
              />
              <div
                className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full opacity-10 pointer-events-none"
                style={{
                  background: "radial-gradient(circle, #FF8A4C 0%, transparent 70%)",
                  filter: "blur(40px)",
                }}
              />

              <div className="p-8 relative z-10">
                {/* Header */}
                <div className="mb-8 text-center">
                  <div
                    className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center text-xl font-bold"
                    style={{
                      background: "linear-gradient(135deg, #F26522, #FF8A4C)",
                      boxShadow: "0 0 20px rgba(242,101,34,0.3)",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    F
                  </div>
                  <h2
                    className="text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {mode === "login"
                      ? "Welcome Back"
                      : mode === "signup"
                      ? "Create Account"
                      : "Reset Password"}
                  </h2>
                  <p className="text-fed-text-secondary text-sm">
                    {mode === "login"
                      ? "Enter your credentials to access your account."
                      : mode === "signup"
                      ? "Join the FED KIIT ecosystem today."
                      : "We'll send you a link to reset your password."}
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <AnimatePresence mode="wait">
                    {success && mode === "forgot" ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center mb-4"
                      >
                        Reset link sent to {email}. Please check your inbox.
                      </motion.div>
                    ) : null}

                    {error ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center justify-between mb-4 overflow-hidden"
                      >
                        <span>{error}</span>
                        {error === "Incorrect password." && (
                          <button
                            type="button"
                            onClick={() => {
                              setError("");
                              setMode("forgot");
                            }}
                            className="text-xs text-red-300 hover:text-white underline whitespace-nowrap ml-2"
                          >
                            Reset it
                          </button>
                        )}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  {!success || mode !== "forgot" ? (
                    <>
                      {/* Name Field (Sign Up Only) */}
                      <AnimatePresence>
                        {mode === "signup" && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="relative overflow-hidden"
                          >
                            <div className="pb-4">
                              <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
                                  <User size={18} />
                                </div>
                                <input
                                  type="text"
                                  value={name}
                                  onChange={(e) => setName(e.target.value)}
                                  placeholder="Full Name"
                                  required={mode === "signup"}
                                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-white/40 focus:outline-none focus:border-fed-orange/50 focus:bg-white/10 transition-all"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Email Field */}
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
                          <Mail size={18} />
                        </div>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email Address"
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-white/40 focus:outline-none focus:border-fed-orange/50 focus:bg-white/10 transition-all"
                        />
                      </div>

                      {/* Password Field */}
                      <AnimatePresence>
                        {mode !== "forgot" && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="relative overflow-hidden"
                          >
                            <div className="pt-4">
                              <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
                                  <Lock size={18} />
                                </div>
                                <input
                                  type={showPassword ? "text" : "password"}
                                  value={password}
                                  onChange={(e) => setPassword(e.target.value)}
                                  placeholder="Password"
                                  required
                                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-12 text-white placeholder-white/40 focus:outline-none focus:border-fed-orange/50 focus:bg-white/10 transition-all"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowPassword(!showPassword)}
                                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/40 hover:text-white transition-colors"
                                >
                                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Forgot Password Link */}
                      {mode === "login" && (
                        <div className="flex justify-end mt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setError("");
                              setMode("forgot");
                            }}
                            className="text-xs text-fed-text-secondary hover:text-white transition-colors"
                          >
                            Forgot Password?
                          </button>
                        </div>
                      )}

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 mt-6 rounded-xl text-white font-semibold transition-all relative overflow-hidden group flex items-center justify-center gap-2"
                        style={{
                          background: "linear-gradient(135deg, #F26522, #FF8A4C)",
                          boxShadow: "0 10px 20px -10px rgba(242,101,34,0.5)",
                        }}
                      >
                        {loading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <span>
                              {mode === "login"
                                ? "Sign In"
                                : mode === "signup"
                                ? "Create Account"
                                : "Send Reset Link"}
                            </span>
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                        {/* Shimmer effect */}
                        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSuccess(false);
                        setMode("login");
                      }}
                      className="w-full py-3 mt-4 rounded-xl text-white font-semibold transition-all bg-white/10 hover:bg-white/20 border border-white/10"
                    >
                      Back to Login
                    </button>
                  )}
                </form>

                {/* Footer Toggle */}
                {!success && (
                  <div className="mt-8 text-center text-sm text-fed-text-secondary">
                    {mode === "login" ? (
                      <p>
                        Don't have an account?{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setError("");
                            setMode("signup");
                          }}
                          className="text-fed-orange hover:text-white font-semibold transition-colors"
                        >
                          Sign Up
                        </button>
                      </p>
                    ) : mode === "signup" ? (
                      <p>
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setError("");
                            setMode("login");
                          }}
                          className="text-fed-orange hover:text-white font-semibold transition-colors"
                        >
                          Sign In
                        </button>
                      </p>
                    ) : (
                      <p>
                        Remember your password?{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setError("");
                            setMode("login");
                          }}
                          className="text-fed-orange hover:text-white font-semibold transition-colors"
                        >
                          Sign In
                        </button>
                      </p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
