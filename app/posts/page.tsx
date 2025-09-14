import { Metadata } from 'next';
import { fetchPosts, fetchUsers } from '@/lib/api';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { BlogCard } from '@/components/blog-card';
import { LoadingSpinner } from '@/components/loading-spinner';

export const metadata: Metadata = {
  title: 'Blog Posts | BlogSpace',
  description: 'Discover all our latest blog posts and articles.',
};

export default async function PostsPage() {
  let posts, users;

  try {
    [posts, users] = await Promise.all([fetchPosts(), fetchUsers()]);
  } catch (error) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-slate-900 mb-4">Error Loading Posts</h1>
              <p className="text-slate-600">Please try again later.</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const userMap = users.reduce((map, user) => {
    map[user.id] = user;
    return map;
  }, {} as Record<number, typeof users[0]>);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">All Blog Posts</h1>
            <p className="text-lg text-slate-600">
              Discover our latest articles and insights on technology, design, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                author={userMap[post.userId]}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
