import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AgentPanel() {
  const { role } = useAuth();

  if (role !== 'agent') {
    return <Navigate to="/my-parcels" replace />;
  }

  return (
    <div className="page-container">
      <h2>Agent Panel</h2>
      <div className="form-card">
        <p>Delivery Agent Status Updates</p>
        <p>
          Placeholder for parcel status progression (booked -&gt; in-transit -&gt;
          out-for-delivery -&gt; delivered) and hub operational toggles.
        </p>
      </div>
    </div>
  );
}

export default AgentPanel;
