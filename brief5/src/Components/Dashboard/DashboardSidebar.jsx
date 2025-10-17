import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const DashboardSidebar = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-gray-200">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <div>
            <h1 className="text-sm font-bold text-gray-800">Maroc Digital Hub</h1>
            <p className="text-xs text-gray-500">Admin Dashboard</p>
          </div>
        </Link>
      </div>

      {/* User Info */}
      {user && (
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-semibold text-xs">
                {user.name ? user.name.split(' ').map(n => n[0]).join('') : 'U'}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-3">
        <ul className="space-y-1">
          <li>
            <Link
              to="/dashboard"
              className="flex items-center space-x-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium"
            >
              <span>📊</span>
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link
              to="/"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm"
            >
              <span>🏠</span>
              <span>Accueil</span>
            </Link>
          </li>
          <li>
            <Link
              to="/events"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm"
            >
              <span>📅</span>
              <span>Événements</span>
            </Link>
          </li>
          <li>
            <Link
              to="/discussions"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm"
            >
              <span>💬</span>
              <span>Discussions</span>
            </Link>
          </li>
          <li>
            <Link
              to="/publish-startup"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm"
            >
              <span>🚀</span>
              <span>Publier Startup</span>
            </Link>
          </li>
          <li>
            <Link
              to="/add-event"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm"
            >
              <span>➕</span>
              <span>Ajouter Événement</span>
            </Link>
          </li>
          <li>
            <Link
              to="/manage-startups"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm"
            >
              <span>🏢</span>
              <span>Gérer Startups</span>
            </Link>
          </li>
          <li>
            <Link
              to="/manage-events"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm"
            >
              <span>📅</span>
              <span>Gérer Événements</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default DashboardSidebar;