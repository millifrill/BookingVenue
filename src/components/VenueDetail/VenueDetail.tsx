import Booking from '../Booking/Booking';
import type { Venue } from '../../types/Venue';
import { Image } from 'react-bootstrap';
import styles from './VenueDetail.module.css';
import { Link } from 'react-router-dom';
import { imageSrc } from '../../utils/imageSrc';
import {
  ArrowLeft,
  Tag,
  GeoAlt,
  People,
  Wifi,
  Projector,
  Easel2,
  Speaker,
  CupStraw,
  ForkKnife,
  DoorOpen,
  CarFront,
  MusicNoteBeamed,
  PersonWheelchair,
  Check,
  type Icon,
  HouseDoor,
} from 'react-bootstrap-icons';

const amenityIcons: Record<string, Icon> = {
  WiFi: Wifi,
  Projektor: Projector,
  Whiteboard: Easel2,
  Ljudanläggning: Speaker,
  Bar: CupStraw,
  Kök: ForkKnife,
  Omklädningsrum: DoorOpen,
  Parkering: CarFront,
  Scen: MusicNoteBeamed,
  Tillgänglighetsanpassat: PersonWheelchair,
  Default: Check,
};

interface VenueDetailProps {
  venue: Venue | null;
}

export default function VenueDetail({ venue }: VenueDetailProps) {
  if (!venue) {
    return 'Lokal hittades inte.';
  }
  return (
    <section className={styles['venue']}>
      <Link
        to='/'
        className={styles['all-venues-link']}>
        <ArrowLeft /> Alla Lokaler
      </Link>
      <Image
        src={imageSrc(venue.imageURL, 'landscape')}
        alt={venue.name}
        className={styles['image']}
      />
      <div className={styles['content']}>
        <div className={styles['info']}>
          <h1>{venue.name}</h1>
          <div className={styles['location-price-capacity-space']}>
            <div className={styles['location']}>
              <GeoAlt size={18} />
              <span>
                {venue.street}, {venue.postalNumber}
                {` `}
                {venue.cityName}
              </span>
            </div>
            <div className={styles['price']}>
              <Tag size={18} />
              <span>{venue.pricePerHour} kr/timme</span>
            </div>
            <div className={styles['capacity']}>
              <People size={18} />
              <span>Upp till {venue.capacity} personer</span>
            </div>
            <div className={styles['space']}>
              <HouseDoor size={18} />
              <span>{venue.space} m²</span>
            </div>
          </div>
          <div className={styles['description']}>
            <p>{venue.description}</p>
          </div>
          {venue.amenities.length !== 0 && <h2>Det här ingår</h2>}
          <ul className={styles['amenities']}>
            {venue.amenities.map((amenity) => (
              <li
                key={amenity.amenityId}
                className={styles['amenity']}>
                {(() => {
                  const IconComponent =
                    amenityIcons[amenity.name] || amenityIcons.Default;
                  return <IconComponent />;
                })()}
                <span>{amenity.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <Booking venue={venue} />
      </div>
    </section>
  );
}
