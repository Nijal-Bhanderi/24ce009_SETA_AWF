import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">SwiftParcel</div>
      <div className="nav-links">
        {!token && <Link to="/">Login</Link>}
        {token && (
          <>
            <Link to="/book">Book Parcel</Link>
            <Link to="/my-parcels">My Parcels</Link>
            {role === 'agent' && <Link to="/agent">Agent Panel</Link>}
            <span className="nav-user">
              {customer?.name} ({role})
            </span>
            <button onClick={handleLogout} className="btn-secondary">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
