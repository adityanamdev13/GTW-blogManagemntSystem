import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { loginUser, clearError } from '../redux/slices/authSlice';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, user } = useSelector((state) => state.auth);

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
    return () => {
      dispatch(clearError());
    };
  }, [user, navigate, dispatch, from]);

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      dispatch(loginUser(formData));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: null });
    }
  };

  return (
    <div className="flex flex-col gap-10 max-w-md mx-auto ">
  
      <div className="flex flex-col gap-3 text-center">
        <h1 className="text-4xl font-black text-secondary tracking-tight">Welcome Back</h1>
        <p className="text-gray-500 font-medium">Please enter your details to sign in to your account.</p>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm font-medium animate-in fade-in slide-in-from-top-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="Enter your Email"
          icon={Mail}
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
        />
        
        <div className="flex flex-col gap-2">
          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="Enter your password"
            icon={Lock}
            value={formData.password}
            onChange={handleChange}
            error={fieldErrors.password}
          />
    
        </div>

        <Button type="submit" isLoading={loading}>
          Sign In
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Button>
      </form>

      <div className="flex items-center justify-center gap-2 py-4 border-t border-gray-100">
        <span className="text-sm font-medium text-gray-500">Don't have an account?</span>
        <Link to="/register" className="text-sm font-black text-primary hover:text-secondary transition-colors underline underline-offset-4 decoration-primary/20 hover:decoration-secondary">
          Create account
        </Link>
      </div>
    </div>
  );
};

export default Login;