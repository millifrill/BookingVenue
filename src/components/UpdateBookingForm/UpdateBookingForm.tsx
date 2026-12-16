import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import styles from '../Booking/Booking.module.css';
import { validateBookingTime } from '../../utils/validateBookingTime';
import DateTimeRangePicker, {
  type DateTimeRangePickerValue,
} from '../DateTimeRangePicker/DateTimeRangePicker';
import { formatClock } from '../../utils/formatDate';
import { LOCALE } from '../../utils/constants';

export type UpdateBookingFormProps = {
  startTime: string;
  endTime: string;
  onSave: (startTime: string, endTime: string) => void;
};

export default function UpdateBookingForm({
  startTime,
  endTime,
  onSave,
}: UpdateBookingFormProps) {
  const [dateTime, setDateTime] = useState<DateTimeRangePickerValue>({
    date: new Date(startTime).toLocaleDateString(LOCALE),
    from: formatClock(startTime),
    to: formatClock(endTime),
  });
  const [timeError, setTimeError] = useState<string | null>(null);

  function handleSave() {
    const validateBookingTimeMessage = validateBookingTime(
      dateTime.date,
      dateTime.from,
      dateTime.to,
    );
    setTimeError(validateBookingTimeMessage);
    if (validateBookingTimeMessage !== null) return;
    onSave(
      `${dateTime.date} ${dateTime.from}:00`,
      `${dateTime.date} ${dateTime.to}:00`,
    );
  }

  return (
    <aside className={styles['booking']}>
      <DateTimeRangePicker
        value={dateTime}
        onChange={setDateTime}
      />
      {timeError && (
        <p
          data-cy='time-error'
          className='error-message'
          role='alert'>
          {timeError}
        </p>
      )}
      <Button
        className='w-100'
        variant='primary'
        onClick={handleSave}>
        Spara
      </Button>
    </aside>
  );
}
