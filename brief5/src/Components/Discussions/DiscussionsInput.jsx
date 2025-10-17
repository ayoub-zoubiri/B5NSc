import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPost } from '../../redux/slices/discussionsSlice';

const DiscussionsInput = () => {
  const [newMessage, setNewMessage] = useState('');
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { isLoading } = useSelector((state) => state.discussions);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMessage.trim() && user) {
      dispatch(createPost({ content: newMessage.trim() }));
      setNewMessage('');
    }
  };

  if (!user) {
    return (
      <div className="border-t border-gray-200 p-6 bg-gray-50">
        <p className="text-center text-gray-600">
          Veuillez vous connecter pour participer aux discussions
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-gray-200 p-6 bg-white">
      <form onSubmit={handleSubmit} className="flex space-x-4">
        <div className="flex-1">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Poster un message..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
          />
        </div>
        <div className="flex flex-col justify-end">
          <button
            type="submit"
            disabled={!newMessage.trim() || !user || isLoading}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Publication...' : 'Publier'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DiscussionsInput;