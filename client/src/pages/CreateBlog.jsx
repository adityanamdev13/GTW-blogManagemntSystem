import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Save, Type, Tag, AlignLeft, Sparkles } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { createBlog, updateBlog, fetchBlogById, clearBlogError } from '../redux/slices/blogSlice';

const CreateBlog = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const isEditMode = Boolean(blogId);
  const { loading, error, currentBlog } = useSelector((state) => state.blog);

  const [formData, setFormData] = useState({
    title: '',
    tags: '',
    description: ''
  });
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (isEditMode) {
      dispatch(fetchBlogById(blogId));
    }
    return () => {
      dispatch(clearBlogError());
    };
  }, [dispatch, blogId, isEditMode]);

  useEffect(() => {
    if (isEditMode && currentBlog) {
      setFormData({
        title: currentBlog.title || '',
        tags: currentBlog.tags?.join(', ') || '',
        description: currentBlog.description || ''
      });
    }
  }, [currentBlog, isEditMode]);

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = "Title is required";
    if (!formData.description.trim()) errors.description = "Content description is required";
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const tagsArray = formData.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag !== '');

    const submissionData = {
      ...formData,
      tags: tagsArray
    };

    let resultAction;
    if (isEditMode) {
      resultAction = await dispatch(updateBlog({ id: blogId, blogData: submissionData }));
    } else {
      resultAction = await dispatch(createBlog(submissionData));
    }

    if (updateBlog.fulfilled.match(resultAction) || createBlog.fulfilled.match(resultAction)) {
      navigate(isEditMode ? `/blog/${blogId}` : '/');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/30 ">
      <div className="container mx-auto px-4 ">
        <div className="flex flex-col items-center gap-2 mt-8 mb-8">
          
           <h1 className="text-4xl md:text-5xl font-black text-secondary tracking-tight">
             {isEditMode ? 'Edit Blog' : 'Create Blog'}
           </h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl shadow-gray-200/50 border border-gray-200" noValidate>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-400 hover:text-secondary transition-colors group cursor-pointer w-fit"
            >
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all">
                <ArrowLeft size={18} />
              </div>
              <span className="text-sm font-bold">Cancel</span>
            </button>

            <div className="flex gap-3">
              <Button
                type="submit"
                isLoading={loading}
                className="!w-fit !px-10 !py-4 flex items-center gap-2 shadow-lg shadow-primary/20"
              >
                <Save size={18} />
                {isEditMode ? 'Update Changes' : 'Publish Blog'}
              </Button>
            </div>
          </div>

          {error && (
            <div className="mb-8 bg-red-50 border border-red-100 text-red-600 px-6 py-4 rounded-3xl text-sm font-medium animate-in fade-in slide-in-from-top-2">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-10">
              <Input
                label="Blog Title"
                name="title"
                placeholder="Give your masterpiece a name..."
                icon={Type}
                value={formData.title}
                onChange={handleChange}
                error={fieldErrors.title}
              />

              <Input
                label="Tags"
                name="tags"
                placeholder="e.g. technology, health, travel (comma separated)"
                icon={Tag}
                value={formData.tags}
                onChange={handleChange}
                error={fieldErrors.tags}
              />
            </div>

            <div className="space-y-3 flex flex-col">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1 flex items-center gap-2">
                <AlignLeft size={12} />
                Write Content
              </label>
              <div className="flex-1 min-h-[350px] relative group">
                <textarea
                  name="description"
                  placeholder="Start writing your thoughts..."
                  value={formData.description}
                  onChange={handleChange}
                  className={`w-full h-full p-8 rounded-[32px] bg-gray-50 border transition-all outline-none font-medium text-gray-700 leading-relaxed placeholder:text-gray-300 resize-none
                    ${fieldErrors.description ? 'border-red-500 bg-red-50/50' : 'border-gray-100 focus:border-secondary focus:bg-white'}
                  `}
                ></textarea>
              </div>
              {fieldErrors.description && (
                <span className="text-[10px] font-bold text-red-500 px-2 mt-1">
                  {fieldErrors.description}
                </span>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
