import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { registerUser, clearError } from '../redux/slices/authSlice';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      navigate('/');
    }
    return () => {
      dispatch(clearError());
    };
  }, [user, navigate, dispatch]);

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      errors.name = "Full name is required";
    } else if (formData.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters";
    }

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
      const result = await dispatch(registerUser(formData));
      if (registerUser.fulfilled.match(result)) {
        navigate('/login');
      }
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
    <div className="flex flex-col gap-10 max-w-md mx-auto py-4">
      <div className="flex flex-col gap-3 text-center">
        <h1 className="text-4xl font-black text-secondary tracking-tight">Create Account</h1>
        <p className="text-gray-500 font-medium">Join our community of passionate bloggers today.</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm font-medium animate-in fade-in slide-in-from-top-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
        <Input
          label="Full Name"
          type="text"
          name="name"
          placeholder="Enter your name"
          icon={User}
          value={formData.name}
          onChange={handleChange}
          error={fieldErrors.name}
        />

        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="Enter your email"
          icon={Mail}
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
        />
        
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Create a password"
          icon={Lock}
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
        />

        <div className="flex flex-col gap-4 mt-2">
          <Button type="submit" isLoading={loading}>
            Get Started
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Button>
          
        </div>
      </form>

      <div className="flex items-center justify-center gap-2 py-4 border-t border-gray-100">
        <span className="text-sm font-medium text-gray-500">Already have an account?</span>
        <Link to="/login" className="text-sm font-black text-primary hover:text-secondary transition-colors underline underline-offset-4 decoration-primary/20 hover:decoration-secondary">
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default Register;