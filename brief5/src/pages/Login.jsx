// Login page components
import LoginLeftSide from '../Components/Login/LoginLeftSide';
import LoginRightSide from '../Components/Login/LoginRightSide';

const Login = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left side with illustration and welcome text */}
      <LoginLeftSide />
      
      {/* Right side with login form */}
      <LoginRightSide />
    </div>
  );
};

export default Login;