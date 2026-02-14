
import React, { useState } from 'react';
import { Review, AppStats } from '../types';

interface ReviewSectionProps {
  reviews: Review[];
  stats: AppStats;
  onAddReview: (rating: number, comment: string) => void;
  onAddReply: (reviewId: string, text: string) => void;
  isLoggedIn: boolean;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews, stats, onAddReview, onAddReply, isLoggedIn }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      onAddReview(rating, comment);
      setComment('');
      setRating(5);
    }
  };

  const handleReplySubmit = (e: React.FormEvent, reviewId: string) => {
    e.preventDefault();
    if (replyText.trim()) {
      onAddReply(reviewId, replyText);
      setReplyText('');
      setReplyingTo(null);
    }
  };

  return (
    <section className="bg-black py-24 border-t border-neutral-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-6 tracking-tighter">مجتمع Fzone</h2>
          <div className="flex items-center justify-center gap-2">
             <div className="flex items-center gap-1">
               {[...Array(5)].map((_, i) => (
                 <svg key={i} className={`w-6 h-6 ${i < Math.round(stats.averageRating || 5) ? 'text-blue-500' : 'text-neutral-800'}`} fill="currentColor" viewBox="0 0 24 24">
                   <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                 </svg>
               ))}
             </div>
             <span className="text-2xl font-black text-white mr-3">{stats.averageRating || '5.0'}</span>
             <span className="text-neutral-500 font-bold">({reviews.length} تعليق حقيقي)</span>
          </div>
        </div>

        {/* Add Review Form */}
        <div className="bg-neutral-900/40 p-10 rounded-[2.5rem] border border-neutral-800 mb-16 backdrop-blur-sm">
          <h3 className="text-xl font-black text-white mb-8 flex items-center gap-3">
             <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
             {isLoggedIn ? 'شاركنا تجربتك' : 'سجل دخولك للمشاركة'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-sm font-black text-neutral-400 uppercase tracking-widest">التقييم:</span>
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    className={`p-1 transition-all hover:scale-125 ${num <= rating ? 'text-blue-500' : 'text-neutral-700'}`}
                  >
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="ما رأيك في متجر Fzone؟"
              className="w-full bg-black/50 border border-neutral-800 focus:border-blue-500 focus:ring-0 rounded-3xl p-6 text-white placeholder-neutral-600 h-32 transition-all font-medium text-lg resize-none"
              required
            />
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-3xl shadow-xl shadow-blue-900/20 transition-all active:scale-[0.98] text-lg uppercase tracking-widest"
            >
              {isLoggedIn ? 'نشر الآن' : 'سجل الدخول للنشر'}
            </button>
          </form>
        </div>

        {/* Reviews List */}
        <div className="space-y-8">
          {reviews.length === 0 ? (
            <div className="text-center py-20 bg-neutral-900/20 rounded-[3rem] border border-dashed border-neutral-800">
              <div className="text-neutral-600 text-lg font-bold">كن أول من يكتب تعليقاً على Fzone Store</div>
            </div>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="space-y-4">
                <div className="bg-neutral-900/30 p-8 rounded-[2rem] border border-neutral-800 hover:border-neutral-700 transition-colors">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <img 
                        src={review.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.username}`} 
                        alt={review.username} 
                        className="w-12 h-12 rounded-2xl bg-neutral-800 ring-2 ring-neutral-800 object-cover" 
                      />
                      <div>
                        <div className="flex items-center gap-1.5 font-black text-white text-lg">
                          {review.username}
                          {review.isVerified && (
                            <span className="verified-glow">
                              <svg className="w-5 h-5 text-blue-400 fill-current" viewBox="0 0 24 24">
                                <title>موثق</title>
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                              </svg>
                            </span>
                          )}
                        </div>
                        <div className="flex gap-0.5 mt-1.5">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'text-blue-500' : 'text-neutral-800'}`} fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-black text-neutral-600 uppercase tracking-widest bg-neutral-800 px-3 py-1 rounded-full">{review.date}</span>
                  </div>
                  <p className="text-neutral-300 leading-relaxed text-lg font-medium mb-6">{review.comment}</p>
                  
                  <div className="flex justify-start">
                    <button 
                      onClick={() => setReplyingTo(replyingTo === review.id ? null : review.id)}
                      className="text-xs font-black text-blue-500 hover:text-blue-400 uppercase tracking-widest flex items-center gap-2 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                      </svg>
                      رد على التعليق
                    </button>
                  </div>

                  {replyingTo === review.id && (
                    <form onSubmit={(e) => handleReplySubmit(e, review.id)} className="mt-6 animate-in slide-in-from-top-2 duration-300">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="اكتب ردك هنا..."
                        className="w-full bg-black/60 border border-neutral-800 focus:border-blue-500 focus:ring-0 rounded-2xl p-4 text-white placeholder-neutral-700 h-24 transition-all font-medium text-sm resize-none"
                        required
                      />
                      <div className="flex justify-end mt-3 gap-3">
                        <button 
                          type="button"
                          onClick={() => setReplyingTo(null)}
                          className="px-4 py-2 text-xs font-black text-neutral-500 hover:text-white transition-colors"
                        >
                          إلغاء
                        </button>
                        <button 
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95"
                        >
                          نشر الرد
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Nested Replies */}
                {review.replies && review.replies.length > 0 && (
                  <div className="mr-12 space-y-4">
                    {review.replies.map((reply) => (
                      <div key={reply.id} className="bg-neutral-900/10 p-6 rounded-[1.5rem] border border-neutral-900/50 flex items-start gap-4">
                        <img 
                          src={reply.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${reply.username}`} 
                          alt={reply.username} 
                          className="w-10 h-10 rounded-xl bg-neutral-800 object-cover" 
                        />
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5 font-black text-white text-sm">
                              {reply.username}
                              {reply.isVerified && (
                                <span className="verified-glow">
                                  <svg className="w-4 h-4 text-blue-400 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                  </svg>
                                </span>
                              )}
                            </div>
                            <span className="text-[9px] font-black text-neutral-700 uppercase">{reply.date}</span>
                          </div>
                          <p className="text-neutral-400 text-sm font-medium">{reply.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
