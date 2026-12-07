import { MemoryRouter } from 'react-router-dom';
import AdminVenueList from '../../src/components/AdminVenueList/AdminVenueList';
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

const VENUES = [makeVenue({}), makeVenue({ venueId: 2, name: 'Kajplatsen' })];

const mountAdminVenueList = () => {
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
          <AdminVenueList />
        </VenueContext.Provider>
      </AdminAuthContext.Provider>
    </MemoryRouter>,
  );
};

describe('AdminVenueList', () => {
  it('Given venues, When the list is shown, Then every venue has an edit button', () => {
    mountAdminVenueList();

    cy.getByRole('button', { name: 'Ändra Havsutsikten' }).should('be.visible');
    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).should('be.visible');
  });

  it('Given the list is shown, When the admin clicks edit, Then a dialog is filled with that venue', () => {
    mountAdminVenueList();

    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).click();

    cy.get('[role="dialog"]').within(() => {
      cy.getByRole('textbox', { name: 'Namn' }).should(
        'have.value',
        'Kajplatsen',
      );
    });
  });

  it('Given the dialog is open, When the admin closes it, Then the dialog is gone', () => {
    mountAdminVenueList();
    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).click();

    cy.get('[role="dialog"]').within(() => {
      cy.getByRole('button', { name: 'Close' }).click();
    });

    cy.get('[role="dialog"]').should('not.exist');
  });
});
