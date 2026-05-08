import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MessageCircle, Send, Trash2, User, Clock, Reply, CornerDownRight } from 'lucide-react';
import { fetchCommentsByBlogId, addComment, deleteComment } from '../../redux/slices/commentSlice';
import Button from '../ui/Button';
import ConfirmModal from '../common/ConfirmModal';


const CommentItem = ({ comment, allComments, onReply, onDelete, currentUser }) => {
  const [isReplying, setIsReplying] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const replies = allComments.filter(c => c.parentId === comment._id);

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!replyContent.trim()) return;
    await onReply(replyContent, comment._id);
    setReplyContent('');
    setIsReplying(false);
  };

  const formatRelativeTime = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInSeconds = Math.floor((now - date) / 1000);
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 group animate-in fade-in slide-in-from-left-2">
        <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-400 flex-shrink-0 flex items-center justify-center border border-gray-200">
          <User size={20} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-3">
              <span className="font-black text-secondary text-sm">{comment.author?.name}</span>
              <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <Clock size={10} className="text-primary" /> {formatRelativeTime(comment.createdAt)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {currentUser && (
                <button 
                  onClick={() => setIsReplying(!isReplying)}
                  className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest transition-all p-1.5 rounded-lg
                    ${isReplying ? 'bg-primary text-white' : 'text-gray-400 hover:text-primary hover:bg-primary/5'}
                  `}
                >
                  <Reply size={12} />
                  {isReplying ? 'Cancel' : 'Reply'}
                </button>
              )}
              {currentUser && currentUser._id === comment.author?._id && (
                <button 
                  onClick={() => onDelete(comment._id)}
                  className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-all p-1.5 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          </div>
          <p className="text-gray-600 font-medium leading-relaxed bg-gray-50/50 p-4 rounded-2xl rounded-tl-none border border-gray-100/50">
            {comment.content}
          </p>

          {/* Reply Input */}
          {isReplying && (
            <form onSubmit={handleReplySubmit} className="mt-4 animate-in zoom-in-95 duration-200">
              <div className="flex gap-3 items-end">
                 <div className="flex-1 bg-white border border-primary/20 rounded-2xl p-3 focus-within:border-primary transition-all">
                    <textarea
                      placeholder={`Reply to ${comment.author?.name}...`}
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      className="w-full bg-transparent border-none focus:ring-0 resize-none text-sm font-medium text-gray-700 min-h-[60px]"
                      autoFocus
                    />
                 </div>
                 <button 
                   type="submit"
                   disabled={!replyContent.trim()}
                   className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center hover:bg-primary/90 disabled:opacity-50 transition-all shadow-lg shadow-primary/20 flex-shrink-0"
                 >
                   <Send size={18} />
                 </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Recursive Replies */}
      {replies.length > 0 && (
        <div className="pl-6 md:pl-10 border-l-2 border-gray-50 ml-5 flex flex-col gap-6 pt-2 pb-2">
          {replies.map(reply => (
            <CommentItem 
              key={reply._id}
              comment={reply}
              allComments={allComments}
              onReply={onReply}
              onDelete={onDelete}
              currentUser={currentUser}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CommentSection = ({ blogId }) => {
  const dispatch = useDispatch();
  const { comments, loading } = useSelector((state) => state.comment);
  const { user } = useSelector((state) => state.auth);
  const [content, setContent] = useState('');
  const [commentToDelete, setCommentToDelete] = useState(null);

  useEffect(() => {
    if (blogId) {
      dispatch(fetchCommentsByBlogId(blogId));
    }
  }, [dispatch, blogId]);

  const rootComments = useMemo(() => {
    return comments.filter(c => !c.parentId);
  }, [comments]);

  const handleAddComment = async (text, parentId = null) => {
    const payload = { content: text, blogId };
    if (parentId) payload.parentId = parentId;
    
    const resultAction = await dispatch(addComment(payload));
    if (addComment.fulfilled.match(resultAction)) {
      if (!parentId) setContent('');
    }
  };

  const handleDelete = (commentId) => {
    setCommentToDelete(commentId);
  };

  const confirmDelete = () => {
    if (commentToDelete) {
      dispatch(deleteComment(commentToDelete));
      setCommentToDelete(null);
    }
  };

  return (
    <div className="mt-16 pt-12 border-t border-gray-100">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center border border-primary/10">
          <MessageCircle size={24} />
        </div>
        <h2 className="text-2xl font-black text-secondary">Comments ({comments?.length || 0})</h2>
      </div>

      {user ? (
        <form onSubmit={(e) => { e.preventDefault(); handleAddComment(content); }} className="mb-12 bg-white rounded-[32px] p-8 border border-gray-100 shadow-xl shadow-gray-100/50 group focus-within:border-primary/30 transition-all">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary text-white flex-shrink-0 flex items-center justify-center font-black text-sm shadow-lg shadow-secondary/10">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <textarea
                placeholder="Share your thoughts on this masterpiece..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 resize-none font-medium text-gray-700 placeholder:text-gray-300 min-h-[100px] text-lg"
              ></textarea>
              <div className="flex justify-end">
                <Button 
                  type="submit" 
                  isLoading={loading && !content}
                  disabled={!content.trim()}
                  className="!w-fit !px-10 !py-4 flex items-center gap-2 shadow-lg shadow-primary/10"
                >
                  <Send size={18} />
                  <span>Post Comment</span>
                </Button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="mb-12 p-10 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200 text-center">
          <p className="text-gray-500 font-bold mb-4">Login to join the conversation</p>
          <Button onClick={() => window.location.href = '/login'} className="!w-fit !px-10">Login Now</Button>
        </div>
      )}

      {/* Comments Tree */}
      <div className="space-y-10">
        {rootComments?.length > 0 ? (
          rootComments.map((comment) => (
            <CommentItem 
              key={comment._id}
              comment={comment}
              allComments={comments}
              onReply={handleAddComment}
              onDelete={handleDelete}
              currentUser={user}
            />
          ))
        ) : (
          <div className="py-20 text-center">
             <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                <MessageCircle size={32} />
             </div>
            <p className="text-gray-400 font-bold italic">No comments yet. Be the first to start the discussion!</p>
          </div>
        )}
      </div>

      <ConfirmModal 
        isOpen={!!commentToDelete}
        onClose={() => setCommentToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Comment?"
        message="Are you sure you want to remove this comment? This action cannot be reversed."
        confirmText="Yes, Delete"
      />
    </div>
  );
};

export default CommentSection;
