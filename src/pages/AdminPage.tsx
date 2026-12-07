import { Button, Alert } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminContext/useAdminContext';
import AddVenue from '../components/AddVenue/AddVenue';
import AdminVenueList from '../components/AdminVenueList/AdminVenueList';
import DeleteVenue from '../components/DeleteVenue/DeleteVenue';
import { useVenueContext } from '../context/VenueContext/useVenueContext';
import { useState } from 'react';
import styles from './AdminPage.module.css';
import AdminVenueCard from '../components/AdminVenueCard/AdminVenueCard';

export default function AdminPage() {
  const { isLoggedIn, setIsLoggedIn, setToken } = useAdminAuth();
  const { allVenues, alert } = useVenueContext();
  const [venueId] = useState('');
  const venue = allVenues.find((v) => String(v.venueId) === venueId);

  function logOut() {
    setIsLoggedIn(false);
    setToken(null);
  }

  if (!isLoggedIn) {
    return (
      <Navigate
        to='/admin/login'
        replace
      />
    );
  }

  return (
    <>
      {alert && (
        <Alert
          className='alert'
          variant={alert.variant}>
          {alert.text}
        </Alert>
      )}
      <section className='text-center'>
        <h1>Admin</h1>
        <Button onClick={logOut}>Logga ut</Button>
        <AddVenue />
      </section>
      <section className={styles['handle-venue']}>
        {venue && <DeleteVenue venue={venue} />}
        {allVenues.map((v) => (
          <AdminVenueCard
            key={v.venueId}
            venue={v}
          />
        ))}
      </section>
      <AdminVenueList />
    </>
  );
}
