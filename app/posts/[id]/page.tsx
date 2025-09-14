import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { fetchPost, fetchUser } from '@/lib/api';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, User, Clock, Share2 } from 'lucide-react';

interface PostPageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  try {
    const post = await fetchPost(params.id);
    const author = await fetchUser(post.userId);
    
    return {
      title: `${post.title.charAt(0).toUpperCase() + post.title.slice(1)} | BlogSpace`,
      description: post.body.substring(0, 155) + (post.body.length > 155 ? '...' : ''),
      keywords: 'blog, article, technology, design, lifestyle',
      authors: [{ name: author.name }],
      openGraph: {
        title: post.title.charAt(0).toUpperCase() + post.title.slice(1),
        description: post.body.substring(0, 155) + (post.body.length > 155 ? '...' : ''),
        type: 'article',
        publishedTime: new Date().toISOString(),
        authors: [author.name],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title.charAt(0).toUpperCase() + post.title.slice(1),
        description: post.body.substring(0, 155) + (post.body.length > 155 ? '...' : ''),
      },
    };
  } catch {
    return {
      title: 'Post Not Found | BlogSpace',
      description: 'The requested blog post could not be found.',
    };
  }
}


import { fetchPosts } from '@/lib/api';

export async function generateStaticParams() {
  const posts = await fetchPosts();
  return posts.map(post => ({
    id: post.id.toString(),
  }));
}

export default async function PostPage({ params }: PostPageProps) {
  let post, author;
  
  try {
    post = await fetchPost(params.id);
    author = await fetchUser(post.userId);
  } catch {
    notFound();
  }

  const readingTime = Math.ceil(post.body.split(' ').length / 200);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link href="/">
              <Button variant="outline" size="sm" className="mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Posts
              </Button>
            </Link>
          </div>

          <article>
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader className="pb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    Article
                  </Badge>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                    Featured
                  </Badge>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-6">
                  {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
                </h1>
                
                <div className="flex flex-wrap items-center gap-6 text-slate-600 border-b border-slate-200 pb-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {author.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{author.name}</p>
                      <p className="text-sm text-slate-500">{author.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">March 15, 2024</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{readingTime} min read</span>
                  </div>
                  
                  <Button variant="outline" size="sm" className="ml-auto">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="prose prose-slate max-w-none">
                <div className="text-lg leading-relaxed text-slate-700 whitespace-pre-line">
                  {post.body.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-6 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Author Bio */}
            <Card className="mt-8 border-slate-200 bg-white">
              <CardHeader>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">About the Author</h3>
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {author.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 text-lg">{author.name}</h4>
                    <p className="text-slate-600 mb-2">{author.email}</p>
                    <p className="text-slate-700 leading-relaxed">
                      Passionate writer and thought leader sharing insights on technology, design, and innovation. 
                      Always exploring new ideas and connecting with creative minds around the world.
                    </p>
                    {author.website && (
                      <a 
                        href={`https://${author.website}`} 
                        className="text-blue-600 hover:text-blue-800 font-medium mt-2 inline-block"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit Website →
                      </a>
                    )}
                  </div>
                </div>
              </CardHeader>
            </Card>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
