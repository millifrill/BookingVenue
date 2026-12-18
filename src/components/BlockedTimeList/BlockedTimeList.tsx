import { useState } from 'react';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import type { BlockedTime } from '../../types/BlockedTime';
import { ChevronDown, Trash } from 'react-bootstrap-icons';
import type { Venue } from '../../types/Venue';
import { API_URL, FAILED_MESSAGE } from '../../utils/constants';
import axios from 'axios';
import { useAdminAuth } from '../../context/AdminContext/useAdminContext';
import EventDateTime from '../EventDateTime/EventDateTime';

export default function BlockedTimeList({
  allBlockings,
  venue,
  errorMsg,
  setErrorMsg,
  successMsg,
  setSuccessMsg,
  reloadBlockings,
}: {
  allBlockings: BlockedTime[];
  venue: Venue;
  errorMsg: string | null;
  setErrorMsg: (value: string | null) => void;
  successMsg: string | null;
  setSuccessMsg: (value: string | null) => void;
  reloadBlockings: () => void;
}) {
  const { token } = useAdminAuth();
  const [isExpanded, setIsExpanded] = useState(true);

  async function deleteBlockedTime(blockedTimeId: number) {
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      await axios.delete<BlockedTime>(
        `${API_URL}/blocked-time/${blockedTimeId}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setSuccessMsg(`Blockeringen för ${venue.name} har tagits bort.`);
      reloadBlockings();
    } catch (error) {
      console.error(error);
      setErrorMsg(FAILED_MESSAGE);
    }
  }

  return (
    <>
      {successMsg && (
        <p
          className='success-message'
          role='status'>
          {successMsg}
        </p>
      )}
      {allBlockings.length === 0 ? (
        <p>Det finns inga blockeringar för {venue.name}</p>
      ) : (
        <>
          {errorMsg && (
            <p
              className='error-message'
              role='alert'>
              {errorMsg}
            </p>
          )}

          <ListGroup variant='flush'>
            {allBlockings.map((blocking) => (
              <ListGroup.Item>
                <div>
                  <div id={`blocking-${blocking.blockedTimeId}`}>
                    <EventDateTime
                      startTime={blocking.startTime}
                      endTime={blocking.endTime}
                    />
                    <Button
                      onClick={() => setIsExpanded(!isExpanded)}
                      aria-controls={`blocking-${blocking.blockedTimeId}`}
                      aria-expanded={isExpanded}
                      variant='outline-primary'
                      className='btn btn-outline'>
                      <ChevronDown />
                    </Button>
                  </div>
                  <Collapse in={isExpanded}>
                    <div>
                      <p> {blocking.reason}</p>
                    </div>
                  </Collapse>

                  <Button
                    onClick={() => deleteBlockedTime(blocking.blockedTimeId)}
                    variant='outline-danger'>
                    <Trash /> Ta bort
                  </Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </>
      )}
    </>
  );
}
