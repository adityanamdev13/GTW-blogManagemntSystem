import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Calendar, 
  Clock, 
  User, 
  Tag, 
  Edit3, 
  Trash2, 
} from 'lucide-react';
import { fetchBlogById, deleteBlog } from '../redux/slices/blogSlice';
import Button from '../components/ui/Button';
import CommentSection from '../components/blog/CommentSection';
import ConfirmModal from '../components/common/ConfirmModal';

const DetailBlog = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { currentBlog, loading, error } = useSelector((state) => state.blog);
  const { user } = useSelector((state) => state.auth);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);

  useEffect(() => {
    if (blogId) {
      dispatch(fetchBlogById(blogId));
    }
  }, [dispatch, blogId]);

  const handleDelete = async () => {
    const resultAction = await dispatch(deleteBlog(blogId));
    if (deleteBlog.fulfilled.match(resultAction)) {
      navigate('/');
    }
  };

  if (loading && !currentBlog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-bold animate-pulse">Loading masterpiece...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center shadow-xl shadow-red-100">
          <Trash2 size={40} />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black text-secondary mb-2">Error Loading Blog</h2>
          <p className="text-gray-500 font-medium">{error}</p>
        </div>
        <Button onClick={() => navigate('/')} className="!w-fit !px-8">Back to Home</Button>
      </div>
    );
  }

  if (!currentBlog) return null;

  const isAuthor = user && user._id === currentBlog.author?._id;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-white pb-24 pt-12">
      <article className="container mx-auto px-4 max-w-4xl">
        {/* Header Section */}
        <header className="mb-12">
          <div className="flex flex-wrap gap-2 mb-6">
            {currentBlog.tags?.map((tag, index) => (
              <span key={index} className="flex items-center gap-1.5 px-4 py-1.5 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">
                <Tag size={12} />
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-8">
            <h1 className="text-4xl md:text-6xl font-black text-secondary leading-tight tracking-tight flex-1">
              {currentBlog.title}
            </h1>
            
            {isAuthor && (
              <div className="flex items-center gap-3 pt-2">
                <Link to={`/edit-blog/${blogId}`}>
                  <button className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-sm hover:shadow-blue-100 group">
                    <Edit3 size={20} className="group-hover:scale-110 transition-transform" />
                  </button>
                </Link>
                <button 
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm hover:shadow-red-100 group"
                >
                  <Trash2 size={20} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 py-8 border-y border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-secondary text-white flex items-center justify-center shadow-lg shadow-secondary/10">
                <User size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Written By</span>
                <span className="text-lg font-black text-secondary">{currentBlog.author?.name}</span>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Calendar size={12} className="text-primary" /> Published
                </span>
                <span className="text-sm font-bold text-secondary">{formatDate(currentBlog.createdAt)}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Clock size={12} className="text-primary" /> At
                </span>
                <span className="text-sm font-bold text-secondary">{formatTime(currentBlog.createdAt)}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 text-xl font-medium leading-relaxed whitespace-pre-wrap">
            {currentBlog.description}
          </p>
        </div>

        <CommentSection blogId={blogId} />
      </article>

      <ConfirmModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Blog Post?"
        message={`Are you sure you want to delete "${currentBlog.title}"? This action is permanent and will remove all associated comments.`}
        confirmText="Yes, Delete Blog"
      />
    </div>
  );
};

export default DetailBlog;