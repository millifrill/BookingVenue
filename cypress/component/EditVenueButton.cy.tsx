import EditVenueButton from '../../src/components/EditVenueButton/EditVenueButton';
import { VenueContext } from '../../src/context/VenueContext/useVenueContext';
import { AdminAuthContext } from '../../src/context/AdminContext/useAdminContext';
import type { Venue } from '../../src/types/Venue';

const VENUE: Venue = {
  venueId: 2,
  cityId: 1,
  name: 'Kajplatsen',
  cityName: 'Göteborg',
  street: 'Hamngatan 5',
  postalNumber: '41101',
  description: 'Nära havet',
  space: 120,
  capacity: 40,
  pricePerHour: 900,
  imageURL: 'https://example.com/kaj.jpg',
  amenities: [],
};

const mountEditVenueButton = () => {
  cy.mount(
    <AdminAuthContext.Provider
      value={{
        isLoggedIn: true,
        setIsLoggedIn: cy.stub(),
        token: 'test-token',
        setToken: cy.stub(),
      }}>
      <VenueContext.Provider
        value={{
          allVenues: [VENUE],
          errorMsg: null,
          setErrorMsg: cy.stub(),
          setAllVenues: cy.stub(),
          alert: null,
          setAlert: cy.stub(),
          reloadVenues: cy.stub(),
        }}>
        <EditVenueButton venue={VENUE} />
      </VenueContext.Provider>
    </AdminAuthContext.Provider>,
  );
};

describe('EditVenueButton', () => {
  it('Given a venue, When the button is shown, Then no dialog is open', () => {
    mountEditVenueButton();

    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).should('be.visible');
    cy.get('[role="dialog"]').should('not.exist');
  });

  it('Given the button is shown, When the admin clicks edit, Then a dialog is filled with the venue', () => {
    mountEditVenueButton();

    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).click();

    cy.get('[role="dialog"]').within(() => {
      cy.getByRole('textbox', { name: 'Namn' }).should(
        'have.value',
        'Kajplatsen',
      );
    });
  });

  it('Given the dialog is open, When the admin closes it, Then the dialog is gone', () => {
    mountEditVenueButton();
    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).click();

    cy.get('[role="dialog"]').within(() => {
      cy.getByRole('button', { name: 'Close' }).click();
    });

    cy.get('[role="dialog"]').should('not.exist');
  });
});
