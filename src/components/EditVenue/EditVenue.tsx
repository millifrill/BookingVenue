import { useState } from 'react';
import axios from 'axios';
import AddVenueForm, { type NewVenue } from '../AddVenueForm/AddVenueForm';
import { useVenueContext } from '../../context/VenueContext/useVenueContext';
import { useAdminAuth } from '../../context/AdminContext/useAdminContext';
import { getCities } from '../../utils/getCities';
import {
  API_URL,
  FAILED_MESSAGE,
  LOGGED_OUT_MESSAGE,
  VENUE_UPDATED_MESSAGE,
} from '../../utils/constants';
import type { Venue } from '../../types/Venue';
import bookingStyles from '../Booking/Booking.module.css';
import styles from './EditVenue.module.css';

export type EditVenueProps = {
  venue: Venue;
};

export default function EditVenue({ venue }: EditVenueProps) {
  const { allVenues, reloadVenues } = useVenueContext();
  const { token, setToken, setIsLoggedIn } = useAdminAuth();
  const [message, setMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const initialValues: NewVenue = {
    cityId: venue.cityId,
    name: venue.name,
    street: venue.street,
    postalNumber: venue.postalNumber,
    description: venue.description,
    space: venue.space,
    capacity: venue.capacity,
    pricePerHour: venue.pricePerHour,
    imageURL: venue.imageURL,
  };

  async function handleSave(updatedVenue: NewVenue) {
    setMessage(null);
    setSaveError(null);

    try {
      await axios.put(`${API_URL}/venue/${venue.venueId}`, updatedVenue, {
        headers: { Authorization: `Bearer ${token}` },
      });
      reloadVenues();
      setMessage(VENUE_UPDATED_MESSAGE);
    } catch (error) {
      if (
        axios.isAxiosError(error) &&
        (error.response?.status === 401 || error.response?.status === 403)
      ) {
        setToken(null);
        setIsLoggedIn(false);
        setSaveError(LOGGED_OUT_MESSAGE);
        return;
      }
      setSaveError(FAILED_MESSAGE);
    }
  }

  return (
    <section className={styles['edit-venue']}>
      <AddVenueForm
        cities={getCities(allVenues)}
        onAdd={handleSave}
        initialValues={initialValues}
        submitLabel='Spara ändringar'
        idPrefix='edit-'
      />
      {message && <p role='status'>{message}</p>}
      {saveError && (
        <p
          className={bookingStyles['error']}
          role='alert'>
          {saveError}
        </p>
      )}
    </section>
  );
}
