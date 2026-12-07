import type { Venue } from '../../types/Venue';
import styles from './AdminVenueCard.module.css';
import DeleteVenue from '../DeleteVenue/DeleteVenue';
import { GeoAlt } from 'react-bootstrap-icons';

export default function AdminVenueCard({ venue }: { venue: Venue }) {
  return (
    <article className={styles['admin-card']}>
      <section className={styles['admin-image-info']}>
        <img
          className={styles['admin-image']}
          src={venue.imageURL}
          alt={venue.name}
        />
        <span>
          <h3>{venue.name}</h3>
          <GeoAlt /> {venue.street}, {venue.postalNumber} {venue.cityName}
        </span>
      </section>
      <section className={styles['admin-buttons']}>
        <DeleteVenue venue={venue} />
        <DeleteVenue venue={venue} />{' '}
        {/* Ska bytas ut mot Ändra knapp, satt den här för att kunna styla css tillfälligt */}
      </section>
    </article>
  );
}
