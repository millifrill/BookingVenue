import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Pencil } from 'react-bootstrap-icons';
import EditVenue from '../EditVenue/EditVenue';
import type { Venue } from '../../types/Venue';

export default function EditVenueButton({ venue }: { venue: Venue }) {
  const [showModal, setShowModal] = useState(false);

  function handleClose() {
    setShowModal(false);
  }

  return (
    <>
      <Button
        aria-label={`Ändra ${venue.name}`}
        variant='outline-primary'
        onClick={() => setShowModal(true)}>
        <Pencil /> Ändra
      </Button>
      <Modal
        show={showModal}
        onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Ändra lokal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <EditVenue venue={venue} />
        </Modal.Body>
      </Modal>
    </>
  );
}
