import { useState, type SubmitEvent } from 'react';
import { Button, Form } from 'react-bootstrap';
import DateTimeRangePicker, {
  type DateTimeRangePickerValue,
} from '../DateTimeRangePicker/DateTimeRangePicker';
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
  setSuccessMsg,
  reloadBlockings,
}: {
  venueId: number;
  setShowAddBlockingForm: (value: boolean) => void;
  setSuccessMsg: (value: string | null) => void;
  reloadBlockings: () => void;
}) {
  const { token } = useAdminAuth();
  const [dateTime, setDateTime] = useState<DateTimeRangePickerValue>({
    date: '',
    from: '',
    to: '',
  });
  const [reason, setReason] = useState<string>('');
  const [reasonErrorMsg, setReasonErrorMsg] = useState<string | null>(null);
  const [dateTimeErrorMsg, setDateTimeErrorMsg] = useState<string | null>(null);
  const [addError, setAddError] = useState<string | null>(null);
  const startTime = `${dateTime.date}T${dateTime.from}:00`;
  const endTime = `${dateTime.date}T${dateTime.to}:00`;

  async function handleAddBlockedTime(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setReasonErrorMsg(null);
    setDateTimeErrorMsg(null);
    setAddError(null);
    setSuccessMsg(null);
    if (reason.trim() === '') {
      setReasonErrorMsg('Du behöver ange en anledning');
      return;
    }
    if (dateTime.date === '' || dateTime.from === '' || dateTime.to === '') {
      setDateTimeErrorMsg(SELECT_TIME_MESSAGE);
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
      setSuccessMsg('Blockeringen har lagts till');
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
      <Form.Group className='form-field'>
        <Form.Label className='form-field-label'>Anledning</Form.Label>
        <Form.Control
          as='textarea'
          rows={3}
          maxLength={255}
          className='form-field-control'
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </Form.Group>
      <DateTimeRangePicker
        value={dateTime}
        onChange={setDateTime}
      />
      {reasonErrorMsg && <p className='error-message'>{reasonErrorMsg}</p>}
      {dateTimeErrorMsg && <p className='error-message'>{dateTimeErrorMsg}</p>}
      {addError && <p className='error-message'>{addError}</p>}
      <Button
        className='w-100'
        type='submit'
        variant='primary'>
        Bekräfta blockering
      </Button>
    </Form>
  );
}
