import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, User, ArrowRight, Tag, Clock } from 'lucide-react';

const BlogCard = ({ blog }) => {
  const { title, description, author, createdAt, tags, _id } = blog;
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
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
    <div 
      onClick={() => navigate(`/blog/${_id}`)}
      className="group bg-white border border-gray-200 rounded-3xl p-6 shadow-2xl shadow-primary/5 transition-all duration-500 flex flex-col gap-5 h-full relative overflow-hidden hover:scale-[1.02] cursor-pointer"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-colors duration-500" />
      
      <div className="flex flex-wrap gap-2 relative z-10">
        {tags?.slice(0, 3).map((tag, index) => (
          <span 
            key={index} 
            className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full transition-colors duration-500"
          >
            <Tag size={10} />
            {tag}
          </span>
        ))}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 relative z-10">
        <h3 className="text-xl font-black text-primary leading-tight transition-colors duration-300 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-500 text-sm font-medium leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>

      {/* Meta Data */}
      <div className="mt-auto pt-6 border-t border-gray-50 flex flex-col gap-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center transition-all duration-500">
              <User size={14} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-secondary uppercase tracking-tight">{author?.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1">
                  <Calendar size={10} className="text-primary/60" />
                  {formatDate(createdAt)}
                </span>
                <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1">
                  <Clock size={10} className="text-primary/60" />
                  {formatTime(createdAt)}
                </span>
              </div>
            </div>
          </div>
          
          <div 
            className="w-10 h-10 rounded-2xl bg-secondary text-white flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300 shadow-lg shadow-secondary/10"
          >
            <ArrowRight size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
