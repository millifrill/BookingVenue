import { useState } from 'react';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import type { BlockedTime } from '../../types/BlockedTime';
import { Trash } from 'react-bootstrap-icons';
import { API_URL, LOGGED_OUT_MESSAGE } from '../../utils/constants';
import axios from 'axios';
import { useAdminAuth } from '../../context/AdminContext/useAdminContext';
import EventDateTime from '../EventDateTime/EventDateTime';
import styles from '../BlockedTimeList/BlockedTimeList.module.css';

export default function BlockedTimeList({
  allBlockings,
  errorMsg,
  setErrorMsg,
  successMsg,
  setSuccessMsg,
  reloadBlockings,
  clearMessages,
}: {
  allBlockings: BlockedTime[];
  errorMsg: string | null;
  setErrorMsg: (value: string | null) => void;
  successMsg: string | null;
  setSuccessMsg: (value: string | null) => void;
  reloadBlockings: () => void;
  clearMessages: () => void;
}) {
  const { token, setToken, setIsLoggedIn } = useAdminAuth();
  const [isExpandedId, setIsExpandedId] = useState<number | null>(null);

  async function deleteBlockedTime(blockedTimeId: number) {
    clearMessages();

    try {
      await axios.delete(`${API_URL}/blocked-time/${blockedTimeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccessMsg('Blockeringen har tagits bort');
      reloadBlockings();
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
      console.error('Failed to delete blocking', error);
      setErrorMsg('Misslyckades med att ta bort blockeringen');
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
        <p className={styles['no-blockings']}>Inga blockeringar</p>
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
              <ListGroup.Item
                className={styles['list-group']}
                key={blocking.blockedTimeId}>
                <div className={styles['blocking-row']}>
                  <EventDateTime
                    startTime={blocking.startTime}
                    endTime={blocking.endTime}
                  />
                  <div>
                    <Button
                      onClick={() => deleteBlockedTime(blocking.blockedTimeId)}
                      variant='outline-danger'
                      className={styles['delete']}>
                      <Trash size={18} />
                    </Button>
                  </div>
                </div>
                <div className={styles['blocking-summary']}>
                  <button
                    type='button'
                    area-expanded={`blocking-${blocking.blockedTimeId}`}
                    className={styles['reason-toggle']}
                    onClick={() => {
                      setIsExpandedId(
                        isExpandedId === blocking.blockedTimeId
                          ? null
                          : blocking.blockedTimeId,
                      );
                      clearMessages();
                    }}>
                    <span
                      className={
                        isExpandedId === blocking.blockedTimeId
                          ? styles['reason']
                          : styles['reason-clamped']
                      }>
                      {blocking.reason}
                    </span>
                  </button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </>
      )}
    </>
  );
}
