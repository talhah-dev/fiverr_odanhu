import React, { useState/* , useContext */ } from 'react';
import { MessageCircle } from 'lucide-react';
import backbase from '../../context/BackbaseClient';
/* import DataContext from '../../context/DataContext'; */

/**
 * Floating Review Widget with Supabase submission
 * - Collapsed as a circle at the bottom-right corner
 * - Expands to show a review form with CSS transitions
 * - Submits feedback to Supabase table `feedback`
 *
 * Usage:
 *   npm install lucide-react @supabase/supabase-js
 *   // in supabaseClient.js:
 *   // import { createClient } from '@supabase/supabase-js';
 *   // export const supabase = createClient(
 *   //   process.env.NEXT_PUBLIC_SUPABASE_URL,
 *   //   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
 *   // );
 *   // Ensure you provide a UserContext with `user.id` (nullable)
 *
 *   import ReviewWidget from './ReviewWidget';
 *   <UserContext.Provider value={{ user }}>
 *     <App />
 *     <ReviewWidget />
 *   </UserContext.Provider>
 */
const FeedbackWidget = () => {
  /* const { currentUser: user } = useContext(DataContext); */
  const [isOpen, setIsOpen] = useState(false);

  // form state
  const [score, setScore] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [includePageUrl, setIncludePageUrl] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const toggleOpen = () => {
    setIsOpen(prev => !prev);
    setError(null);
    setSuccess(false);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const pageUrl = includePageUrl ? window.location.href : null;
    /* const userUuid = user ? user.id : null; */

    const { error: insertError } = await backbase
      .from('feedback')
      .insert([
        {
          feedback: feedbackText,
          score: score,
          page_url: pageUrl,
          /* user_uuid: userUuid, */
        },
      ]);

    if (insertError) {
      setError(insertError.message);
      console.error(insertError)
    } else {
      setSuccess(true);
      // reset form
      setFeedbackText('');
      setScore(5);
      setIncludePageUrl(false);
      // auto-close after 2s
      setTimeout(() => setIsOpen(false), 2000);
    }

    setLoading(false);
  };

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex flex-col items-end
        ${!isOpen ? 'pointer-events-none' : ''}`}
    >
      {/* Review Form Container */}
      <div
        className={
          `bg-white shadow-lg rounded-2xl p-4 w-80 transform origin-bottom-right transition-all duration-300 ease-in-out
           ${isOpen
             ? 'opacity-100 scale-100 pointer-events-auto'
             : 'opacity-0 scale-75 pointer-events-none'}
          `
        }
      >
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold">Leave some Feedback</h3>
          <button onClick={toggleOpen} className="text-gray-500 hover:text-gray-700 pointer-events-auto">
            &times;
          </button>
        </div>

        {success ? (
          <div className="text-green-600">Thank you for your feedback!</div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <div className="text-red-600 mb-2">{error}</div>}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Your rating</label>
              <select
                value={score}
                onChange={e => setScore(Number(e.target.value))}
                disabled={loading}
                className="w-full border rounded p-2"
              >
                <option value={5}>5 - Excellent</option>
                <option value={4}>4 - Good</option>
                <option value={3}>3 - Average</option>
                <option value={2}>2 - Poor</option>
                <option value={1}>1 - Terrible</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Your review</label>
              <textarea
                value={feedbackText}
                onChange={e => setFeedbackText(e.target.value)}
                disabled={loading}
                className="w-full border rounded p-2"
                rows={4}
                placeholder="Write your thoughts here..."
              />
            </div>
            <div className="mb-4 flex items-center">
              <input
                type="checkbox"
                id="relevantUrl"
                checked={includePageUrl}
                onChange={e => setIncludePageUrl(e.target.checked)}
                disabled={loading}
                className="h-4 w-4 text-orange-600 border-gray-300 rounded"
              />
              <label htmlFor="relevantUrl" className="ml-2 block text-sm text-gray-700">
                Page URL relevant
              </label>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="pointer-events-auto w-full bg-orange-600 text-white rounded-2xl p-2 hover:bg-orange-700 disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        )}
      </div>

      {/* Toggle Button */}
      <button
        onClick={toggleOpen}
        className="pointer-events-auto mt-2 bg-orange-600 text-white p-4 rounded-full shadow-lg hover:bg-orange-700 focus:outline-none"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
};

export default FeedbackWidget;