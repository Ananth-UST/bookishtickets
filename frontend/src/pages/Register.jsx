import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Sparkles,
  Rocket,
  Star,
  CheckCircle
} from 'lucide-react';
import { authApi } from '../api';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (password) => {
    return password.length >= 8;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters long');
      setIsLoading(false);
      return;
    }

    if (!agreedToTerms) {
      setError('Please agree to the terms and conditions');
      setIsLoading(false);
      return;
    }

    try {
      await authApi.post('/register', { name, email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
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

  const passwordRequirements = [
    { text: 'At least 8 characters', met: password.length >= 8 },
    { text: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { text: 'Contains lowercase letter', met: /[a-z]/.test(password) },
    { text: 'Contains number', met: /\d/.test(password) },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-900/20 via-primary-900/10 to-accent-900/20"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      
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
              <div className="h-16 w-16 bg-gradient-to-r from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center shadow-glow">
                <Rocket className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-4 w-4 text-primary-400 absolute -top-1 -right-1 animate-pulse" />
            </motion.div>
          </div>
          <h1 className="text-4xl font-bold premium-text-gradient mb-2">
            Join EventVault
          </h1>
          <p className="text-dark-400">
            Create your account and start discovering amazing events
          </p>
        </motion.div>

        {/* Register Form */}
        <motion.div
          variants={itemVariants}
          className="premium-card"
        >
          <form onSubmit={handleRegister} className="form-section">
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

            {/* Name Field */}
            <div className="form-group">
              <label className="form-label flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>Full Name</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="premium-input pl-12"
                  placeholder="Enter your full name"
                  required
                />
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-dark-500" />
              </div>
            </div>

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
                  placeholder="Create a strong password"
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
              
              {/* Password Requirements */}
              {password && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 space-y-2"
                >
                  {passwordRequirements.map((req, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      {req.met ? (
                        <CheckCircle className="h-4 w-4 text-success-400" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 border-dark-600"></div>
                      )}
                      <span className={`text-sm ${req.met ? 'text-success-400' : 'text-dark-500'}`}>
                        {req.text}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="form-group">
              <label className="form-label flex items-center space-x-2">
                <Lock className="h-4 w-4" />
                <span>Confirm Password</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="premium-input pl-12 pr-12"
                  placeholder="Confirm your password"
                  required
                />
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-dark-500" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-dark-500 hover:text-primary-400 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {confirmPassword && (
                <div className="mt-2 flex items-center space-x-2">
                  {password === confirmPassword ? (
                    <CheckCircle className="h-4 w-4 text-success-400" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-danger-500"></div>
                  )}
                  <span className={`text-sm ${password === confirmPassword ? 'text-success-400' : 'text-danger-400'}`}>
                    {password === confirmPassword ? 'Passwords match' : 'Passwords do not match'}
                  </span>
                </div>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="mb-6">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="h-4 w-4 text-primary-500 bg-dark-800 border-dark-600 rounded focus:ring-primary-500 focus:ring-offset-0 mt-1"
                />
                <span className="text-sm text-dark-400">
                  I agree to the{' '}
                  <Link to="/terms" className="text-primary-400 hover:text-primary-300">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-primary-400 hover:text-primary-300">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading || !agreedToTerms}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="premium-button-accent w-full flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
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

          {/* Social Registration */}
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full glass-morphism-dark rounded-xl px-6 py-3 flex items-center justify-center space-x-3 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="h-5 w-5 bg-blue-500 rounded"></div>
              <span className="text-white">Sign up with Google</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full glass-morphism-dark rounded-xl px-6 py-3 flex items-center justify-center space-x-3 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="h-5 w-5 bg-gray-800 rounded"></div>
              <span className="text-white">Sign up with GitHub</span>
            </motion.button>
          </div>

          {/* Login Link */}
          <div className="text-center mt-8">
            <p className="text-dark-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          variants={itemVariants}
          className="mt-8 space-y-4"
        >
          <h3 className="text-center text-white font-semibold mb-4">Why join EventVault?</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-primary-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Star className="h-4 w-4 text-primary-400" />
              </div>
              <p className="text-sm text-dark-400">Access exclusive events and early bird tickets</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-accent-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-4 w-4 text-accent-400" />
              </div>
              <p className="text-sm text-dark-400">Personalized recommendations based on your interests</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-success-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-4 w-4 text-success-400" />
              </div>
              <p className="text-sm text-dark-400">Secure ticket purchasing and instant confirmation</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Register;
