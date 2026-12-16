import { lazy, Suspense, useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Pencil } from 'react-bootstrap-icons';
import type { Venue } from '../../types/Venue';

const EDITVENUE = lazy(() => import('../EditVenue/EditVenue'));

export default function EditVenueButton({ venue }: { venue: Venue }) {
  const [showModal, setShowModal] = useState(false);

  function handleClose() {
    setShowModal(false);
  }

  return (
    <>
      <Button
        aria-label={`Ändra ${venue.name}`}
        variant='outline'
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
          <Suspense fallback={<p>Laddar...</p>}>
            <EDITVENUE venue={venue} />
          </Suspense>
        </Modal.Body>
      </Modal>
    </>
  );
}
