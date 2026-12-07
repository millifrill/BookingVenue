import { MemoryRouter } from 'react-router-dom';
import AdminPage from '../../src/pages/AdminPage';
import { VenueContext } from '../../src/context/VenueContext/useVenueContext';
import { AdminAuthContext } from '../../src/context/AdminContext/useAdminContext';
import type { Venue } from '../../src/types/Venue';

const makeVenue = (overrides: Partial<Venue>): Venue => ({
  venueId: 1,
  cityId: 1,
  name: 'Havsutsikten',
  cityName: 'Göteborg',
  street: 'Storgatan 1',
  postalNumber: '41101',
  description: 'Nära havet',
  space: 120,
  capacity: 40,
  pricePerHour: 900,
  imageURL: 'https://example.com/hav.jpg',
  amenities: [],
  ...overrides,
});

const VENUES = [
  makeVenue({}),
  makeVenue({ venueId: 2, name: 'Kajplatsen', street: 'Hamngatan 5' }),
];

const mountAdminPage = () => {
  cy.mount(
    <MemoryRouter>
      <AdminAuthContext.Provider
        value={{
          isLoggedIn: true,
          setIsLoggedIn: cy.stub(),
          token: 'test-token',
          setToken: cy.stub(),
        }}>
        <VenueContext.Provider
          value={{
            allVenues: VENUES,
            errorMsg: null,
            setErrorMsg: cy.stub(),
            setAllVenues: cy.stub(),
            alert: null,
            setAlert: cy.stub(),
            reloadVenues: cy.stub(),
          }}>
          <AdminPage />
        </VenueContext.Provider>
      </AdminAuthContext.Provider>
    </MemoryRouter>,
  );
};

describe('AdminPage edit venue', () => {
  it('Given the admin page is shown, When the admin clicks edit on a venue, Then the edit form opens in a dialog', () => {
    mountAdminPage();

    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).click();

    cy.get('[role="dialog"]').within(() => {
      cy.getByRole('textbox', { name: 'Gatuadress' }).should(
        'have.value',
        'Hamngatan 5',
      );
    });
  });

  it('Given a venue is chosen in the dropdown, When it is shown, Then it can be removed but no edit form is shown', () => {
    mountAdminPage();

    cy.getByRole('combobox', { name: 'Lokal' }).select('Havsutsikten');

    cy.getByRole('button', { name: 'Ta bort lokal' }).should('be.visible');
    cy.contains('button', 'Spara ändringar').should('not.exist');
  });
});
