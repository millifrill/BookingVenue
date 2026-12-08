import { Button, Modal } from 'react-bootstrap';
import { CalendarX } from 'react-bootstrap-icons';
import type { Venue } from '../../types/Venue';
import { useState } from 'react';
import AddBlockedTimeForm from '../AddBlockedTimeForm/AddBlockedTimeForm';

export default function BlockedTimes({ venue }: { venue: Venue }) {
  const [showModal, setShowModal] = useState(false);

  function handleClose() {
    setShowModal(false);
  }

  return (
    <>
      <div>
        {venue && (
          <Button
            aria-label={`Blockeringar för ${venue.name}`}
            variant={'outline'}
            onClick={() => setShowModal(true)}>
            <CalendarX /> Blockeringar
          </Button>
        )}
      </div>
      <Modal
        show={showModal}
        onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Blockeringar</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <AddBlockedTimeForm venueId={venue.venueId} />
        </Modal.Body>
      </Modal>
    </>
  );
}
