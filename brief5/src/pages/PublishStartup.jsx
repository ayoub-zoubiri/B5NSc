// Publish Startup page components
import PublishStartupLeftSide from '../Components/PublishStartup/PublishStartupLeftSide';
import PublishStartupRightSide from '../Components/PublishStartup/PublishStartupRightSide';

const PublishStartup = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left side with illustration and welcome text */}
      <PublishStartupLeftSide />
      
      {/* Right side with publish startup form */}
      <PublishStartupRightSide />
    </div>
  );
};

export default PublishStartup;