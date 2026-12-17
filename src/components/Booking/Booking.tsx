import { useState, type SubmitEvent } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import type { Venue } from '../../types/Venue';
import {
  NAME_MESSAGE,
  FAILED_MESSAGE,
  ALREADY_BOOKED_MESSAGE,
  API_URL,
} from '../../utils/constants';
import { formatLongDate } from '../../utils/formatDate';
import styles from './Booking.module.css';
import { validateBookingTime } from '../../utils/validateBookingTime';
import DateTimeRangePicker, {
  type DateTimeRangePickerValue,
} from '../DateTimeRangePicker/DateTimeRangePicker';

export default function Booking({ venue }: { venue: Venue }) {
  const [dateTime, setDateTime] = useState<DateTimeRangePickerValue>({
    date: '',
    from: '',
    to: '',
  });
  const startTime = `${dateTime.date}T${dateTime.from}:00`;
  const endTime = `${dateTime.date}T${dateTime.to}:00`;
  const [timeError, setTimeError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);

  function handleBook() {
    const validateBookingTimeMessage = validateBookingTime(
      dateTime.date,
      dateTime.from,
      dateTime.to,
    );
    setTimeError(validateBookingTimeMessage);
    if (validateBookingTimeMessage !== null) return;
    setShowModal(true);
  }

  function handleClose() {
    setShowModal(false);
    setNameError(null);
    if (bookingId) {
      setBookingId(null);
      setDateTime({
        date: '',
        from: '',
        to: '',
      });
      setFirstName('');
      setLastName('');
    }
  }

  async function handleConfirm(e: SubmitEvent) {
    e.preventDefault();
    setNameError(null);

    if (firstName.trim() === '' || lastName.trim() === '') {
      setNameError(NAME_MESSAGE);
      return;
    }

    try {
      const res = await axios.post<{ bookingId: string }>(
        `${API_URL}/booking`,
        {
          venueId: venue.venueId,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          startTime: startTime,
          endTime: endTime,
        },
      );
      setBookingId(res.data.bookingId);
    } catch (error) {
      const isAlreadyBooked =
        axios.isAxiosError(error) && error.response?.status === 409;
      setNameError(isAlreadyBooked ? ALREADY_BOOKED_MESSAGE : FAILED_MESSAGE);
    }
  }

  return (
    <aside className={styles['booking']}>
      <h2>Boka</h2>
      <DateTimeRangePicker
        value={dateTime}
        onChange={setDateTime}
      />

      {timeError && (
        <p
          className='error-message'
          role='alert'>
          {timeError}
        </p>
      )}
      <Button
        className='w-100'
        variant='primary'
        onClick={handleBook}>
        Boka
      </Button>

      <Modal
        show={showModal}
        onHide={handleClose}
        centered>
        <Modal.Header
          closeButton
          closeLabel='Stäng'>
          <Modal.Title as='h3'>
            {bookingId ? 'Bokningen är bekräftad' : 'Slutför bokning'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className={styles['summary']}>
            <img
              className={styles['summary-img']}
              src={venue.imageURL}
              alt={venue.name}
            />
            <div>
              <p className={styles['summary-venue']}>{venue.name}</p>
              <p className={styles['summary-date']}>
                {formatLongDate(dateTime.date)}
              </p>
              <p className={styles['summary-time']}>
                {dateTime.from}–{dateTime.to}
              </p>
            </div>
          </div>
          {bookingId ? (
            <div className={styles['confirmation']}>
              <p>
                Ditt bokningsnummer är{' '}
                <strong className={styles['booking-number']}>
                  {bookingId}
                </strong>
                . Spara det för att kunna hitta din bokning senare.
              </p>
              <Link
                to='/hitta-bokning'
                className='btn btn-outline'>
                Hitta bokning
              </Link>
            </div>
          ) : (
            <Form
              onSubmit={handleConfirm}
              noValidate>
              <Form.Group
                className='field'
                controlId='firstName'>
                <Form.Label>Förnamn</Form.Label>
                <Form.Control
                  className='input'
                  type='text'
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </Form.Group>
              <Form.Group
                className='field'
                controlId='lastName'>
                <Form.Label>Efternamn</Form.Label>
                <Form.Control
                  className='input'
                  type='text'
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </Form.Group>
              {nameError && (
                <p
                  className='error-message'
                  role='alert'>
                  {nameError}
                </p>
              )}
              <Button
                className='w-100'
                type='submit'
                variant='primary'>
                Bekräfta bokning
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </aside>
  );
}
