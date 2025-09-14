import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, User, ArrowRight } from 'lucide-react';
import type { BlogPost, User as UserType } from '@/lib/api';

interface BlogCardProps {
  post: BlogPost;
  author?: UserType;
}

export function BlogCard({ post, author }: BlogCardProps) {
  const excerpt = post.body.substring(0, 120) + (post.body.length > 120 ? '...' : '');
  
  return (
    <Card className="group relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-slate-100 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-400">
      
      {/* Subtle top gradient bar */}
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <CardHeader className="pb-3">
        <h2 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-2 leading-tight">
          {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
        </h2>
        <div className="flex items-center space-x-4 text-sm text-slate-500 mt-2">
          {author && (
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4 text-indigo-500" />
              <span>{author.name}</span>
            </div>
          )}
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4 text-blue-500" />
            <span>2 days ago</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pb-4">
        <p className="text-slate-600 leading-relaxed group-hover:text-slate-800 transition-colors duration-300">
          {excerpt}
        </p>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Link href={`/posts/${post.id}`} className="w-full">
          <Button 
            variant="outline" 
            className="w-full relative overflow-hidden rounded-lg border-slate-300 bg-white/90 backdrop-blur-sm text-slate-800 font-medium shadow-sm 
            group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white group-hover:border-transparent transition-all duration-500"
          >
            Read More
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
