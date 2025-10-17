import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './Components/Layout/Navbar';
import Footer from './Components/Layout/Footer';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MyEvents from './pages/MyEvents';
import Events from './pages/Events';
import Dashboard from './pages/Dashboard';
import Discussions from './pages/Discussions';
import PublishStartup from './pages/PublishStartup';
import AddEvent from './pages/AddEvent';
import ManageStartups from './pages/ManageStartups';
import ManageEvents from './pages/ManageEvents';
import EditStartup from './pages/EditStartup';
import EditEvent from './pages/EditEvent';

function App() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation bar at the top */}
      <Navbar />
      
      {/* Main content area with different pages */}
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/events" 
            element={
              <PrivateRoute>
                <Events />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/discussions" 
            element={
              <PrivateRoute>
                <Discussions />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/my-events" 
            element={
              <PrivateRoute>
                <MyEvents />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/publish-startup" 
            element={
              <PrivateRoute allowedRoles={['startup', 'admin']}>
                <PublishStartup />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <Dashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/add-event" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <AddEvent />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/manage-startups" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <ManageStartups />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/manage-events" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <ManageEvents />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/edit-startup/:id" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <EditStartup />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/edit-event/:id" 
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <EditEvent />
              </PrivateRoute>
            } 
          />
        </Routes>
      </main>
      
      {/* Footer at the bottom */}
      <Footer />
    </div>
  );
}

export default App;