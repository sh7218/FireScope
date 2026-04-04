import './index.css';
import { useState, useEffect } from 'react';
import Map from './components/Map';
import Loader from './components/Loader';
import Header from './components/Header';

function App() {
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://eonet.gsfc.nasa.gov/api/v2.1/events');
        const data = await res.json();
        setEventData(data.events || []);
      } catch (error) {
        console.error('Failed to fetch EONET events:', error);
        setFetchError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <Loader />;
  if (fetchError) return <h1>Error fetching data</h1>;

  return (
  <div className="app">
    <Header />
    {loading ? (
      <Loader />
    ) : fetchError ? (
      <h1>Error fetching data</h1>
    ) : (
      <Map eventData={eventData} />
    )}
  </div>
);
}

export default App;