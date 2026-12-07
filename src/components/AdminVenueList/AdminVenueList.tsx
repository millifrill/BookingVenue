import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { useVenueContext } from '../../context/VenueContext/useVenueContext';
import VenueCard from '../VenueCard/VenueCard';
import EditVenue from '../EditVenue/EditVenue';
import type { Venue } from '../../types/Venue';
import styles from './AdminVenueList.module.css';

export default function AdminVenueList() {
  const { allVenues } = useVenueContext();
  const [editingVenue, setEditingVenue] = useState<Venue | null>(null);

  function handleClose() {
    setEditingVenue(null);
  }

  return (
    <section className={styles['admin-venue-list']}>
      {allVenues.map((venue) => (
        <div
          key={venue.venueId}
          className={styles['venue-row']}>
          <VenueCard venue={venue} />
          <Button
            aria-label={`Ändra ${venue.name}`}
            onClick={() => setEditingVenue(venue)}>
            Ändra
          </Button>
        </div>
      ))}
      <Modal
        show={editingVenue !== null}
        onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Ändra lokal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {editingVenue && <EditVenue venue={editingVenue} />}
        </Modal.Body>
      </Modal>
    </section>
  );
}
