import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { fetchAllBlogs } from '../redux/slices/blogSlice';
import BlogCard from '../components/blog/BlogCard';
import SkeletonCard from '../components/blog/SkeletonCard';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { blogs, loading, pagination } = useSelector((state) => state.blog);

  const initialPage = parseInt(searchParams.get('page')) || 1;
  const initialSearch = searchParams.get('search') || '';
  const initialTag = searchParams.get('tag') || '';

  const [search, setSearch] = useState(initialSearch);
  const [activeTag, setActiveTag] = useState(initialTag);
  const [page, setPage] = useState(initialPage);


  const updateURL = useCallback((params) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    setSearchParams(newParams, { replace: true });
  }, [searchParams, setSearchParams]);

  const queryParams = useMemo(() => ({
    page,
    search,
    tag: activeTag,
    limit: 9
  }), [page, search, activeTag]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      dispatch(fetchAllBlogs(queryParams));
      updateURL(queryParams);
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [dispatch, queryParams, updateURL]);

  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
    updateURL({ page: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [updateURL]);

  const pageNumbers = useMemo(() => {
    return Array.from({ length: pagination?.totalPages || 0 }, (_, i) => i + 1);
  }, [pagination?.totalPages]);


  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        <h1 className="text-4xl font-black text-secondary mb-6 text-center mt-8">All Blogs</h1>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-gray-200 shadow-xl shadow-gray-100/50">
          <div className="w-full md:w-[400px]">
            <Input
              placeholder="Search blogs by title..."
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="!gap-0"
            />
          </div>

          <Button
            onClick={() => navigate('/create-blog')}
            className="!w-fit !py-3 bg-secondary text-white flex items-center gap-2 group"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
            <span>Create Blog</span>
          </Button>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {loading ? (
            Array(9).fill(0).map((_, i) => <SkeletonCard key={i} />)
          ) : blogs?.length > 0 ? (
            blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)
          ) : (
            <div className="col-span-full py-20 flex flex-col items-center text-center gap-4 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
              <div className="w-20 h-20 rounded-3xl bg-white flex items-center justify-center text-gray-300 shadow-sm">
                <Search size={40} />
              </div>
              <h3 className="text-2xl font-black text-secondary">No blogs found</h3>
              <p className="text-gray-500 font-medium max-w-xs"> Sorry !! We couldn't find any blogs !! </p>
            </div>
          )}
        </div>

        {pagination?.totalPages > 1 && (
          <div className="flex items-center justify-center gap-3">
            <button
              disabled={page === 1}
              onClick={() => handlePageChange(page - 1)}
              className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-secondary hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-90"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2">
              {pageNumbers.map((p) => (
                <button
                  key={p}
                  onClick={() => handlePageChange(p)}
                  className={`w-12 h-12 rounded-2xl text-sm font-black transition-all ${page === p
                      ? 'bg-secondary text-white shadow-xl shadow-secondary/20 cursor-default'
                      : 'bg-white border border-gray-100 text-gray-400 hover:border-gray-300 cursor-pointer'
                    }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              disabled={page === pagination.totalPages}
              onClick={() => handlePageChange(page + 1)}
              className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-secondary hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-90"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;