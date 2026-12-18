import { Calendar, Clock } from 'react-bootstrap-icons';
import { formatShortDate, formatTime } from '../../utils/formatDate';
import styles from '../EventDateTime/EventDateTime.module.css';

export default function EventDateTime({
  startTime,
  endTime,
}: {
  startTime: string;
  endTime: string;
}) {
  return (
    <div className={styles['meta']}>
      <span>
        <Calendar size={18} />
        {formatShortDate(startTime)}
      </span>
      <span>
        <Clock size={18} />
        {formatTime(startTime, endTime)}
      </span>
    </div>
  );
}
