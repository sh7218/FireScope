const LocationInfoBox = ({ info, onClose }) => {
  return (
    <div className="location-info">
      <button className="location-info-close" onClick={onClose}>
        ×
      </button>
      <h2>Event Location Info</h2>
      <ul>
        <li>
          ID: <strong>{info.id}</strong>
        </li>
        <li>
          Title: <strong>{info.title}</strong>
        </li>
      </ul>
    </div>
  );
};

export default LocationInfoBox;