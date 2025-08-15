import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react';
import { BlogPost } from '../types/blog';

interface FeaturedPostsSliderProps {
  posts: BlogPost[];
}

const FeaturedPostsSlider: React.FC<FeaturedPostsSliderProps> = ({ posts }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === posts.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [posts.length]);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? posts.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === posts.length - 1 ? 0 : currentIndex + 1);
  };

  if (posts.length === 0) return null;

  const currentPost = posts[currentIndex];

  return (
    <div className="relative h-[500px] rounded-2xl overflow-hidden group">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={currentPost.featuredImage}
          alt={currentPost.title}
          className="w-full h-full object-cover transition-transform duration-700 transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="p-8 text-white max-w-2xl">
          <div className="flex items-center text-sm opacity-90 mb-4">
            <Calendar className="w-4 h-4 mr-2" />
            {new Date(currentPost.publishDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
            <Clock className="w-4 h-4 ml-6 mr-2" />
            {currentPost.readingTime} min read
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
            <Link 
              to={`/blog/${currentPost.id}`}
              className="hover:text-blue-300 transition-colors duration-200"
            >
              {currentPost.title}
            </Link>
          </h2>
          
          <p className="text-lg opacity-90 mb-6 line-clamp-2">
            {currentPost.excerpt}
          </p>

          <Link
            to={`/blog/${currentPost.id}`}
            className="inline-flex items-center px-6 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Read Article
          </Link>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm transition-colors duration-200 opacity-0 group-hover:opacity-100"
        aria-label="Previous post"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm transition-colors duration-200 opacity-0 group-hover:opacity-100"
        aria-label="Next post"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {posts.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              index === currentIndex ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedPostsSlider;