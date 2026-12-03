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
  it('Given no venue is chosen, When the page is shown, Then no edit form is shown', () => {
    mountAdminPage();

    cy.contains('button', 'Spara ändringar').should('not.exist');
  });

  it('Given the admin page is shown, When a venue is chosen, Then the edit form is filled with that venue', () => {
    mountAdminPage();

    cy.getByRole('combobox', { name: 'Lokal' }).select('Havsutsikten');

    cy.contains('form', 'Spara ändringar').within(() => {
      cy.getByRole('textbox', { name: 'Namn' }).should(
        'have.value',
        'Havsutsikten',
      );
    });
  });

  it('Given another venue is chosen, When the choice changes, Then the edit form shows the new venue', () => {
    mountAdminPage();

    cy.getByRole('combobox', { name: 'Lokal' }).select('Havsutsikten');
    cy.getByRole('combobox', { name: 'Lokal' }).select('Kajplatsen');

    cy.contains('form', 'Spara ändringar').within(() => {
      cy.getByRole('textbox', { name: 'Gatuadress' }).should(
        'have.value',
        'Hamngatan 5',
      );
    });
  });
});
