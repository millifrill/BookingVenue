import type { Venue } from '../../types/Venue';
import styles from './AdminVenueCard.module.css';
import DeleteVenue from '../DeleteVenue/DeleteVenue';
import { GeoAlt } from 'react-bootstrap-icons';
import BlockedTimes from '../BlockedTimes/BlockedTimes';
import EditVenueButton from '../EditVenueButton/EditVenueButton';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { imageSrc } from '../../utils/imageSrc';

export default function AdminVenueCard({ venue }: { venue: Venue }) {

  return (
    <article className={styles['admin-card']}>
      <section className={styles['admin-image-info']}>
        <LazyLoadImage
          className={styles['admin-image']}
          src={imageSrc(venue.imageURL, 'medium')}
          alt={venue.name}
        />
        <div className={styles['admin-text']}>
          <h3>{venue.name}</h3>
          <div>
            <GeoAlt /> {venue.street}, {venue.postalNumber} {venue.cityName}
          </div>
        </div>
      </section>
      <section className={styles['admin-buttons']}>
        <BlockedTimes venue={venue} />
        <EditVenueButton venue={venue} />
        <DeleteVenue venue={venue} />
      </section>
    </article>
  );
}
