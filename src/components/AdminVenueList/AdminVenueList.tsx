import { Button } from 'react-bootstrap';
import { useVenueContext } from '../../context/VenueContext/useVenueContext';
import VenueCard from '../VenueCard/VenueCard';
import type { Venue } from '../../types/Venue';
import styles from './AdminVenueList.module.css';

export type AdminVenueListProps = {
  onEdit: (venue: Venue) => void;
};

export default function AdminVenueList({ onEdit }: AdminVenueListProps) {
  const { allVenues } = useVenueContext();

  return (
    <section className={styles['admin-venue-list']}>
      {allVenues.map((venue) => (
        <div
          key={venue.venueId}
          className={styles['venue-row']}>
          <VenueCard venue={venue} />
          <Button
            aria-label={`Ändra ${venue.name}`}
            onClick={() => onEdit(venue)}>
            Ändra
          </Button>
        </div>
      ))}
    </section>
  );
}
