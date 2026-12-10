import { useState, type SubmitEvent } from 'react';
import { Button, Form } from 'react-bootstrap';
import DateTimeFilter, {
  type DateTimeFilterValue,
} from '../DateTimeFilter/DateTimeFilter';
import filterStyles from '../FilterBar/FilterBar.module.css';
import styles from '../AddBlockedTimeForm/AddBlockedTimeForm.module.css';
import {
  API_URL,
  FAILED_MESSAGE,
  LOGGED_OUT_MESSAGE,
  SELECT_TIME_MESSAGE,
} from '../../utils/constants';
import axios from 'axios';
import { useAdminAuth } from '../../context/AdminContext/useAdminContext';

export default function AddBlockedTimeForm({
  venueId,
  setShowAddBlockingForm,
  reloadBlockings,
}: {
  venueId: number;
  setShowAddBlockingForm: (value: boolean) => void;
  reloadBlockings: () => void;
}) {
  const [reason, setReason] = useState<string>('');
  const { token } = useAdminAuth();
  const [dateTime, setDateTime] = useState<DateTimeFilterValue>({
    date: '',
    from: '',
    to: '',
  });
  const [reasonErrorMessage, setReasonErrorMessage] = useState<string | null>(
    null,
  );
  const [dateTimeErrorMessage, setDateTimeErrorMessage] = useState<
    string | null
  >(null);
  const [addError, setAddError] = useState<string | null>(null);
  // const [blockedTimeAddedMessage, setBlockedTimeAddedMessage] = useState<
  //   string | null
  // >(null);
  const startTime = `${dateTime.date}T${dateTime.from}:00`;
  const endTime = `${dateTime.date}T${dateTime.to}:00`;

  async function handleAddBlockedTime(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setReasonErrorMessage(null);
    setDateTimeErrorMessage(null);
    // setBlockedTimeAddedMessage(null);
    setAddError(null);
    if (reason.trim() === '') {
      setReasonErrorMessage('Du behöver ange en anledning');
      return;
    }
    if (dateTime.date === '' || dateTime.from === '' || dateTime.to === '') {
      setDateTimeErrorMessage(SELECT_TIME_MESSAGE);
      return;
    }

    try {
      await axios.post(
        `${API_URL}/blocked-time`,
        { venueId, reason, startTime, endTime },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      // setBlockedTimeAddedMessage('Blockeringen har lagts till');
      setShowAddBlockingForm(false);
      reloadBlockings();
    } catch (error) {
      if (
        axios.isAxiosError(error) &&
        (error.response?.status === 401 || error.response?.status === 403)
      ) {
        setAddError(LOGGED_OUT_MESSAGE);
        return;
      }
      setAddError(FAILED_MESSAGE);
    }
  }

  return (
    <Form
      className={styles['form']}
      onSubmit={handleAddBlockedTime}>
      <Form.Group className={filterStyles['field']}>
        <Form.Label className={filterStyles['label']}>Anledning</Form.Label>
        <Form.Control
          as='textarea'
          rows={3}
          maxLength={255}
          className={filterStyles['control']}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </Form.Group>
      <DateTimeFilter
        value={dateTime}
        onChange={setDateTime}
      />
      {reasonErrorMessage && (
        <p className={styles['error-message']}>{reasonErrorMessage}</p>
      )}
      {dateTimeErrorMessage && (
        <p className={styles['error-message']}>{dateTimeErrorMessage}</p>
      )}
      {addError && <p className={styles['error-message']}>{addError}</p>}
      {/* {blockedTimeAddedMessage && (
        <p className={styles['success-message']}>{blockedTimeAddedMessage}</p>
      )} */}
      <Button
        className={styles['full-width']}
        type='submit'
        variant='primary'>
        Bekräfta blockering
      </Button>
    </Form>
  );
}
