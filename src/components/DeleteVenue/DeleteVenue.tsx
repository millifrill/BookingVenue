import styles from './DeleteVenue.module.css';
import axios from 'axios';
import { API_URL } from '../../utils/constants';
import { useVenueContext } from '../../context/VenueContext/useVenueContext';
import { useAdminAuth } from '../../context/AdminContext/useAdminContext';
import { Button, Form } from 'react-bootstrap';
import VenueCard from '../VenueCard/VenueCard';
import { useState } from 'react';

export default function DeleteVenue() {
  const { token, setIsLoggedIn, setToken } = useAdminAuth();
  const { allVenues, setAllVenues, setAlert } = useVenueContext();
  const [venueId, setVenueId] = useState('');
  const venue = allVenues.find((v) => String(v.venueId) === venueId);

  async function handleDelete() {
    try {
      await axios.delete(`${API_URL}/venue/${venue?.venueId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAllVenues((venues) =>
        venues.filter((item) => item.venueId !== venue?.venueId),
      );
      setAlert({
        variant: 'success',
        text: `Borttagning lyckades. ${venue?.name} togs bort.`,
      });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        setAlert({
          variant: 'danger',
          text: `Borttagning misslyckades. ${venue?.name} har aktiva bokningar.`,
        });
        return;
      }
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        setAlert({
          variant: 'danger',
          text: 'Borttagning misslyckades. Lokalen hittades inte.',
        });
        return;
      }
      if (
        axios.isAxiosError(error) &&
        (error.response?.status === 401 || error.response?.status === 403)
      ) {
        setToken(null);
        setIsLoggedIn(false);
        setAlert({
          variant: 'danger',
          text: `Borttagning misslyckades. Du är inte längre inloggad.`,
        });
        return;
      }
      setAlert({
        variant: 'danger',
        text: 'Borttagning misslyckades. Något gick fel.',
      });
    }
  }
  return (
    <div className={styles['delete-venue']}>
      <Form.Group controlId='adminId' className={styles['form']}>
        <Form.Label>Lokal</Form.Label>
        <Form.Select
          value={venue ? venueId : ''}
          onChange={(e) => setVenueId(e.target.value)}>
          <option value=''>Välj lokal...</option>
          {allVenues.map((v) => (
            <option
              key={v.venueId}
              value={v.venueId}>
              {v.name}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
      {venue && (
        <section className={styles['card-deleteBtn']}>
          <VenueCard venue={venue} />
          <Button
            className={styles['delete-btn']}
            onClick={handleDelete}>
            Ta bort lokal
          </Button>
          {/*Ska redigera och ta bort knapp vara på samma sida? isf bör denna component ändra namn till EditVenue*/}
          <Button
            onClick={() => {}}>
            Redigera lokal
          </Button>
        </section>
      )}
    </div>
  );
}
