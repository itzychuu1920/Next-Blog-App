'use client';

import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchPosts, fetchUsers } from '@/lib/api';
import { Navbar } from '@/components/navbar';
import { BlogCard } from '@/components/blog-card';
import { Footer } from '@/components/footer';
import { LoadingSpinner } from '@/components/loading-spinner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const { data: posts, isLoading: postsLoading, error: postsError } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const filteredPosts = useMemo(() => {
    if (!posts) return [];
    if (!searchQuery.trim()) return posts;
    
    return posts.filter(post =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.body.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [posts, searchQuery]);

  const isLoading = postsLoading || usersLoading;

  if (postsError) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load blog posts. Please try again later.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onSearch={setSearchQuery} searchQuery={searchQuery} />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Welcome to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                BlogVerse
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Discover thought-provoking articles, insights, and stories from creative minds around the world.
            </p>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Read Our Latest Blogs
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Explore our blog posts covering technology, design, lifestyle, and much more subjects.
              </p>
            </div>

            {searchQuery && (
              <div className="mb-8">
                <p className="text-slate-600">
                  {filteredPosts.length > 0
                    ? `Found ${filteredPosts.length} post${filteredPosts.length !== 1 ? 's' : ''} matching "${searchQuery}"`
                    : `No posts found matching "${searchQuery}"`
                  }
                </p>
              </div>
            )}

            {isLoading ? (
              <LoadingSpinner />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => {
                  const author = users?.find(user => user.id === post.userId);
                  return (
                    <BlogCard 
                      key={post.id} 
                      post={post} 
                      author={author}
                    />
                  );
                })}
              </div>
            )}

            {filteredPosts.length === 0 && !isLoading && searchQuery && (
              <div className="text-center py-12">
                <p className="text-slate-500 text-lg">
                  Try adjusting your search terms or browse all posts.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}