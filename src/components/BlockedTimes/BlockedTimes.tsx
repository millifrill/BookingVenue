import axios from 'axios';
import { Button, Modal } from 'react-bootstrap';
import { CalendarX, PlusLg } from 'react-bootstrap-icons';
import type { Venue } from '../../types/Venue';
import { useCallback, useEffect, useState, lazy, Suspense } from 'react';
import BlockedTimeList from '../BlockedTimeList/BlockedTimeList';
import { API_URL, LOGGED_OUT_MESSAGE } from '../../utils/constants';
import type { BlockedTime } from '../../types/BlockedTime';
import { useAdminAuth } from '../../context/AdminContext/useAdminContext';
import styles from '../BlockedTimes/BlockedTimes.module.css';

const ADDBLOCKEDTIMEFORM = lazy(
  () => import('../AddBlockedTimeForm/AddBlockedTimeForm'),
);

export default function BlockedTimes({ venue }: { venue: Venue }) {
  const { token, setToken, setIsLoggedIn } = useAdminAuth();
  const [showModal, setShowModal] = useState(false);
  const [allBlockings, setAllBlockings] = useState<BlockedTime[]>([]);
  const [showAddBlockingForm, setShowAddBlockingForm] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);
  const reloadBlockings = useCallback(
    () => setReloadCount((count) => count + 1),
    [],
  );

  function handleClose() {
    setShowModal(false);
    setShowAddBlockingForm(false);
    clearMessages();
  }

  function clearMessages() {
    setErrorMsg(null);
    setSuccessMsg(null);
  }

  useEffect(() => {
    async function getBlockedTimes() {
      setErrorMsg(null);

      try {
        const res = await axios.get<BlockedTime[]>(
          `${API_URL}/blocked-time/venue/${venue.venueId}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        setAllBlockings(res.data);
      } catch (error) {
        if (
          axios.isAxiosError(error) &&
          (error.response?.status === 401 || error.response?.status === 403)
        ) {
          setToken(null);
          setIsLoggedIn(false);
          setErrorMsg(LOGGED_OUT_MESSAGE);
          return;
        }
        console.error('Failed to fetch blockings', error);
        setErrorMsg('Misslyckades med att hämta blockeringarna');
      }
    }
    getBlockedTimes();
  }, [venue.venueId, token, setToken, setIsLoggedIn, reloadCount]);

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
          {showAddBlockingForm === true ? (
            <Modal.Title>Lägg till blockeringar</Modal.Title>
          ) : (
            <Modal.Title>Blockeringar</Modal.Title>
          )}
        </Modal.Header>
        <Modal.Body>
          {showAddBlockingForm === true ? (
            <Suspense fallback={<p>Laddar...</p>}>
              <ADDBLOCKEDTIMEFORM
                venueId={venue.venueId}
                setShowAddBlockingForm={setShowAddBlockingForm}
                errorMsg={errorMsg}
                setErrorMsg={setErrorMsg}
                setSuccessMsg={setSuccessMsg}
                reloadBlockings={reloadBlockings}
                clearMessages={clearMessages}
              />
            </Suspense>
          ) : (
            <>
              <Button
                onClick={() => {
                  setShowAddBlockingForm(true);
                  clearMessages();
                }}
                variant='outline'
                className={styles['add-block-btn']}>
                <PlusLg /> Lägg till blockering
              </Button>
              <BlockedTimeList
                allBlockings={allBlockings}
                errorMsg={errorMsg}
                setErrorMsg={setErrorMsg}
                successMsg={successMsg}
                setSuccessMsg={setSuccessMsg}
                reloadBlockings={reloadBlockings}
                clearMessages={clearMessages}
              />
            </>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}
