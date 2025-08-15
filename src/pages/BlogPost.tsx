import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, Clock, Heart, Share2, ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import { blogPosts, categories, getRelatedPosts } from '../data/blogData';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  const post = blogPosts.find(p => p.id === id);
  
  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const category = categories.find(cat => cat.id === post.category);
  const relatedPosts = getRelatedPosts(post.id, 3);

  useEffect(() => {
    setLikes(post.likes);
  }, [post.likes]);

  const handleLike = () => {
    if (!isLiked) {
      setLikes(prev => prev + 1);
      setIsLiked(true);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };

  // Generate table of contents from markdown headers
  const generateTableOfContents = (content: string) => {
    const headers = content.match(/^#{1,3}\s+(.+)$/gm) || [];
    return headers.map((header, index) => {
      const level = header.match(/^#+/)?.[0].length || 1;
      const text = header.replace(/^#+\s+/, '');
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return { level, text, id, index };
    });
  };

  const tableOfContents = generateTableOfContents(post.content);

  // Convert markdown content to HTML-like JSX (simplified)
  const renderContent = (content: string) => {
    const sections = content.split('\n\n');
    
    return sections.map((section, index) => {
      // Headers
      if (section.startsWith('#')) {
        const headerMatch = section.match(/^(#+)\s+(.+)$/);
        if (headerMatch) {
          const level = headerMatch[1].length;
          const text = headerMatch[2];
          const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          
          const HeaderTag = `h${Math.min(level + 1, 6)}` as keyof JSX.IntrinsicElements;
          const className = level === 1 ? 'text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white' :
                          level === 2 ? 'text-2xl font-semibold mt-10 mb-4 text-gray-900 dark:text-white' :
                          'text-xl font-medium mt-8 mb-3 text-gray-900 dark:text-white';
          
          return (
            <HeaderTag key={index} id={id} className={className}>
              {text}
            </HeaderTag>
          );
        }
      }

      // Lists
      if (section.includes('- **') || section.includes('1. **')) {
        const listItems = section.split('\n').filter(line => line.trim());
        const isOrdered = section.includes('1. **');
        
        const ListTag = isOrdered ? 'ol' : 'ul';
        const listClassName = isOrdered ? 'list-decimal list-inside space-y-2 ml-4' : 'list-disc list-inside space-y-2 ml-4';
        
        return (
          <ListTag key={index} className={`${listClassName} mb-6 text-gray-700 dark:text-gray-300`}>
            {listItems.map((item, itemIndex) => {
              const cleanItem = item.replace(/^[\d\-]\s*\*\*([^*]+)\*\*:\s*/, '').replace(/^\*\*([^*]+)\*\*:\s*/, '');
              const boldPart = item.match(/\*\*([^*]+)\*\*/)?.[1];
              
              return (
                <li key={itemIndex} className="leading-relaxed">
                  {boldPart && <strong className="text-gray-900 dark:text-white">{boldPart}:</strong>} {cleanItem}
                </li>
              );
            })}
          </ListTag>
        );
      }

      // Regular paragraphs
      if (section.trim() && !section.startsWith('#')) {
        return (
          <p key={index} className="mb-6 text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
            {section.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')}
          </p>
        );
      }

      return null;
    }).filter(Boolean);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      {/* Hero Section */}
      <div className="relative h-96 bg-gray-900 overflow-hidden">
        <img
          src={post.featuredImage}
          alt={post.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
            <Link
              to="/blog"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
            
            {category && (
              <div className="mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${category.color}`}>
                  {category.name}
                </span>
              </div>
            )}
            
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/80">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                {new Date(post.publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                {post.readingTime} min read
              </div>
              <div className="flex items-center">
                <Eye className="w-5 h-5 mr-2" />
                1.2k views
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article className="prose prose-lg max-w-none dark:prose-invert">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Article Summary</h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="text-gray-700 dark:text-gray-300">
                {renderContent(post.content)}
              </div>

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/blog?search=${tag}`}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-200"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Engagement */}
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleLike}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
                      isLiked
                        ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{likes}</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    <Share2 className="w-5 h-5" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Table of Contents */}
              {tableOfContents.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Table of Contents
                  </h3>
                  <nav className="space-y-2">
                    {tableOfContents.map((item) => (
                      <a
                        key={item.index}
                        href={`#${item.id}`}
                        className={`block py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 ${
                          item.level === 1 ? 'font-medium' : 
                          item.level === 2 ? 'ml-4' : 'ml-8'
                        }`}
                      >
                        {item.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Author Info */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <img
                    src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
                    alt="Alex Johnson"
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Alex Johnson</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Digital Storyteller</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Digital nomad sharing insights about technology, travel, and personal growth from around the world.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-16 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPost;