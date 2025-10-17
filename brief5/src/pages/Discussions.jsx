// Discussions page components
import DiscussionsMessages from '../Components/Discussions/DiscussionsMessages';
import DiscussionsInput from '../Components/Discussions/DiscussionsInput';

const Discussions = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main chat area with centered content */}
      <div className="max-w-4xl mx-auto">
        {/* Chat messages section */}
        <DiscussionsMessages />

        {/* Message input form */}
        <DiscussionsInput />
      </div>
    </div>
  );
};

export default Discussions;