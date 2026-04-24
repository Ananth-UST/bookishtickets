import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  ArrowRight,
  Sparkles,
  Shield,
  Zap
} from 'lucide-react';
import { authApi } from '../api';

function Login({ setToken }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const res = await authApi.post('/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setToken(res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-accent-900/10 to-primary-900/20"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md relative z-10"
      >
        {/* Logo Section */}
        <motion.div 
          variants={itemVariants}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="relative"
            >
              <div className="h-16 w-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center shadow-glow">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-4 w-4 text-accent-400 absolute -top-1 -right-1 animate-pulse" />
            </motion.div>
          </div>
          <h1 className="text-4xl font-bold premium-text-gradient mb-2">
            Welcome Back
          </h1>
          <p className="text-dark-400">
            Sign in to access your event dashboard
          </p>
        </motion.div>

        {/* Login Form */}
        <motion.div
          variants={itemVariants}
          className="premium-card"
        >
          <form onSubmit={handleLogin} className="form-section">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-danger-500/20 border border-danger-500/30 rounded-xl flex items-center space-x-3"
              >
                <div className="h-5 w-5 bg-danger-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">!</span>
                </div>
                <span className="text-danger-400 text-sm">{error}</span>
              </motion.div>
            )}

            {/* Email Field */}
            <div className="form-group">
              <label className="form-label flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>Email Address</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="premium-input pl-12"
                  placeholder="Enter your email"
                  required
                />
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-dark-500" />
              </div>
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label className="form-label flex items-center space-x-2">
                <Lock className="h-4 w-4" />
                <span>Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="premium-input pl-12 pr-12"
                  placeholder="Enter your password"
                  required
                />
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-dark-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-dark-500 hover:text-primary-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-primary-500 bg-dark-800 border-dark-600 rounded focus:ring-primary-500 focus:ring-offset-0"
                />
                <span className="text-sm text-dark-400">Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="premium-button w-full flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="flex items-center space-x-4 my-6">
            <div className="flex-1 h-px bg-dark-700"></div>
            <span className="text-dark-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-dark-700"></div>
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full glass-morphism-dark rounded-xl px-6 py-3 flex items-center justify-center space-x-3 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="h-5 w-5 bg-blue-500 rounded"></div>
              <span className="text-white">Continue with Google</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full glass-morphism-dark rounded-xl px-6 py-3 flex items-center justify-center space-x-3 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="h-5 w-5 bg-gray-800 rounded"></div>
              <span className="text-white">Continue with GitHub</span>
            </motion.button>
          </div>

          {/* Sign Up Link */}
          <div className="text-center mt-8">
            <p className="text-dark-400">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
              >
                Create one here
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          variants={itemVariants}
          className="mt-8 grid grid-cols-3 gap-4"
        >
          <div className="text-center">
            <div className="h-10 w-10 bg-primary-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Zap className="h-5 w-5 text-primary-400" />
            </div>
            <p className="text-xs text-dark-500">Fast</p>
          </div>
          <div className="text-center">
            <div className="h-10 w-10 bg-accent-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Shield className="h-5 w-5 text-accent-400" />
            </div>
            <p className="text-xs text-dark-500">Secure</p>
          </div>
          <div className="text-center">
            <div className="h-10 w-10 bg-success-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Sparkles className="h-5 w-5 text-success-400" />
            </div>
            <p className="text-xs text-dark-500">Smart</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Login;
