const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#7c3aed',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div className="parcel-card">
      <div className="parcel-header">
        <strong>{trackingId}</strong>
        <div className="badge-group">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span className="status-pill" style={{ backgroundColor: badgeColor }}>
            {status}
          </span>
        </div>
      </div>

      <div className="parcel-details">
        <p>Destination: {destinationCity}</p>
        <p>Weight: {weightKg} kg</p>
        <p>Service: {serviceType}</p>
        <p>Charge: ₹{charge}</p>
      </div>

      {status === 'booked' && (
        <button className="btn-danger" onClick={() => onCancel(trackingId)}>
          Cancel
        </button>
      )}
    </div>
  );
}

export default ParcelCard;
