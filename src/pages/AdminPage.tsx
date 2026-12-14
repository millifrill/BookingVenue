import { Button, Alert, Modal } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminContext/useAdminContext';
import AdminVenueCard from '../components/AdminVenueCard/AdminVenueCard';
import { useVenueContext } from '../context/VenueContext/useVenueContext';
import styles from './AdminPage.module.css';
import { lazy, Suspense, useState } from 'react';
import { PlusLg } from 'react-bootstrap-icons';

const ADDVENUE = lazy(() => import('../components/AddVenue/AddVenue'));

export default function AdminPage() {
  const { isLoggedIn, setIsLoggedIn, setToken } = useAdminAuth();
  const { allVenues, alert } = useVenueContext();
  const [showModal, setShowModal] = useState(false);

  function handleClose() {
    setShowModal(false);
  }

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
      </section>
      <section className={styles['handle-venue']}>
        <Button
          onClick={() => setShowModal(true)}
          className={`btn btn-outline ${styles['add-venue-btn']}`}>
          <PlusLg />
          Lägg till lokal
        </Button>
        {allVenues.map((v) => (
          <AdminVenueCard
            key={v.venueId}
            venue={v}
          />
        ))}
        <Modal
          show={showModal}
          onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Lägg till lokal</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Suspense fallback={<p>Laddar...</p>}>
              <ADDVENUE />
            </Suspense>
          </Modal.Body>
        </Modal>
      </section>
    </>
  );
}
