import { Calendar, Clock } from 'react-bootstrap-icons';
import { formatShortDate, formatTime } from '../../utils/formatDate';

export default function EventDateTime({
  startTime,
  endTime,
}: {
  startTime: string;
  endTime: string;
}) {
  return (
    <>
      <span>
        <Calendar size={18} />
        {formatShortDate(startTime)}
      </span>
      <span>
        <Clock size={18} />
        {formatTime(startTime, endTime)}
      </span>
    </>
  );
}
