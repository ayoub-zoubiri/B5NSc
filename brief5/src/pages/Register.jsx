// Register page components
import RegisterLeftSide from '../Components/Register/RegisterLeftSide';
import RegisterRightSide from '../Components/Register/RegisterRightSide';

const Register = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left side with illustration and welcome text */}
      <RegisterLeftSide />
      
      {/* Right side with register form */}
      <RegisterRightSide />
    </div>
  );
};

export default Register;