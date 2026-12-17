import { Form } from 'react-bootstrap';
import { HOURS_FROM, HOURS_TO } from '../../utils/constants';
import styles from '../DateTimeRangePicker/DateTimeRangePicker.module.css';
import { todayDateIso, todayTimeIso } from '../../utils/formatDate';

export type DateTimeRangePickerValue = {
  date: string;
  from: string;
  to: string;
};

export type DateTimeRangePickerProps = {
  value: DateTimeRangePickerValue;
  onChange: (dateTime: DateTimeRangePickerValue) => void;
};

export default function DateTimeRangePicker({
  value,
  onChange,
}: DateTimeRangePickerProps) {
  function handleDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange({ ...value, date: e.target.value });
  }

  function handleFromChange(
    e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) {
    onChange({ ...value, from: e.target.value });
  }

  function handleToChange(
    e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) {
    onChange({ ...value, to: e.target.value });
  }

  return (
    <fieldset className={styles['group']}>
      <Form.Label
        as='legend'
        visuallyHidden>
        Datum och tid
      </Form.Label>
      <Form.Group
        className='form-field'
        controlId='date'>
        <Form.Label className='form-field-label'>Datum</Form.Label>
        <Form.Control
          data-cy='date'
          className='form-field-control'
          type='date'
          min={todayDateIso()}
          value={value.date}
          onChange={handleDateChange}
        />
      </Form.Group>
      <div className={`${styles['group']} ${styles['time-row']}`}>
        <Form.Group
          className='form-field'
          controlId='timeFrom'>
          <Form.Label className='form-field-label'>Från</Form.Label>
          <Form.Select
            className='form-field-control select'
            value={value.from}
            onChange={handleFromChange}
            disabled={!value.date}>
            <option value=''>--:--</option>
            {HOURS_FROM.map((hour) => (
              <option
                key={hour}
                value={hour}
                disabled={
                  (todayDateIso() === value.date && hour <= todayTimeIso()) ||
                  (value.to !== '' && hour >= value.to)
                }>
                {hour}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
        <Form.Group
          className='form-field'
          controlId='timeTo'>
          <Form.Label className='form-field-label'>Till</Form.Label>
          <Form.Select
            className='form-field-control select'
            value={value.to}
            onChange={handleToChange}
            disabled={!value.date}>
            <option value=''>--:--</option>
            {HOURS_TO.map((hour) => (
              <option
                key={hour}
                value={hour}
                disabled={
                  (todayDateIso() === value.date && hour <= todayTimeIso()) ||
                  (value.from !== '' && hour <= value.from)
                }>
                {hour}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
      </div>
    </fieldset>
  );
}
