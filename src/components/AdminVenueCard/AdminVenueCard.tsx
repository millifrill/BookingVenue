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
          src={imageSrc(venue.imageURL, 'tiny')}
          alt={venue.name}
        />
        <span>
          <h3>{venue.name}</h3>
          <GeoAlt /> {venue.street}, {venue.postalNumber} {venue.cityName}
        </span>
      </section>
      <section className={styles['admin-buttons']}>
        <EditVenueButton venue={venue} />
        <BlockedTimes venue={venue} />
        <DeleteVenue venue={venue} />
      </section>
    </article>
  );
}
