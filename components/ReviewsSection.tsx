import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Review } from '../types';

const INITIAL_REVIEWS: Review[] = [
  // Mock data since prompt says "Be the first to review" but a website looks better with some placeholders or an empty state that looks inviting.
  // I will honor "Be the first" by starting empty if desired, but for visual appeal I will show an empty state designed to convert.
];

const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    
    const newReview: Review = {
      id: Date.now().toString(),
      author: author || 'Anonymous',
      rating,
      text: comment,
      date: new Date().toLocaleDateString()
    };

    setReviews([newReview, ...reviews]);
    setComment('');
    setAuthor('');
    setRating(0);
  };

  return (
    <section id="reviews" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Write Review Column */}
          <div>
             <h2 className="text-3xl font-serif font-bold text-brand-dark mb-2">Reviews</h2>
             <p className="text-gray-500 mb-8">We value your feedback. Tell us about your experience!</p>
             
             <div className="bg-stone-50 p-8 rounded-2xl shadow-inner">
                <h3 className="text-xl font-bold mb-4">Write a Review</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    className="focus:outline-none transition-transform hover:scale-110"
                                >
                                    <Star 
                                        size={32} 
                                        className={`${(hoverRating || rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                    />
                                </button>
                            ))}
                        </div>
                        <div className="text-xs text-gray-500 mt-1 h-4">
                            {hoverRating === 5 ? 'First-class' : 
                             hoverRating === 4 ? 'Better than most' : 
                             hoverRating === 3 ? 'About what I expected' :
                             hoverRating === 2 ? 'Not the worst...' :
                             hoverRating === 1 ? 'Disappointing' : ''}
                        </div>
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name (Optional)</label>
                        <input 
                            type="text" 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                            placeholder="John Doe"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Review</label>
                        <textarea 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none h-32 resize-none"
                            placeholder="How was your meal?"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <button 
                        type="submit"
                        disabled={rating === 0 || !comment}
                        className="w-full bg-brand-green text-white font-bold py-3 rounded-lg hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Post Review
                    </button>
                </form>
             </div>
          </div>

          {/* Display Reviews Column */}
          <div className="flex flex-col h-full">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Recent Reviews</h3>
            
            {reviews.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50">
                    <div className="bg-blue-100 p-4 rounded-full mb-4">
                         <Star className="text-blue-500" size={32} />
                    </div>
                    <h4 className="text-lg font-bold text-gray-700 mb-2">Be the first to review!</h4>
                    <p className="text-gray-500 text-sm">Nobody has reviewed us yet. Your opinion matters to us and helps others find their new favorite spot.</p>
                </div>
            ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                    {reviews.map((review) => (
                        <div key={review.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <span className="font-bold text-gray-900">{review.author}</span>
                                    <span className="text-xs text-gray-400 block">{review.date}</span>
                                </div>
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-gray-600 italic">"{review.text}"</p>
                        </div>
                    ))}
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;