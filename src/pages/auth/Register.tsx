import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/components/layout/AuthLayout";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout>
      <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="font-bold text-lg text-foreground">CampusConnect</span>
      </div>

      <h2 className="text-2xl font-bold text-foreground">Create your account</h2>
      <p className="text-muted-foreground mt-1 mb-6">Join the verified campus network</p>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground">Full Name</label>
          <input
            type="text"
            placeholder="Alex Johnson"
            className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground">University Email</label>
          <input
            type="email"
            placeholder="you@university.edu"
            className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground">Password</label>
          <div className="relative mt-1.5">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground">I am a...</label>
          <select className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm">
            <option value="student">Student</option>
            <option value="alumni">Alumni</option>
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          type="submit"
          className="w-full py-2.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Create Account
        </motion.button>
      </form>

      <p className="text-sm text-muted-foreground text-center mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-primary font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
