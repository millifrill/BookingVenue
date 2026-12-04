import { MemoryRouter } from 'react-router-dom';
import AdminVenueList from '../../src/components/AdminVenueList/AdminVenueList';
import { VenueContext } from '../../src/context/VenueContext/useVenueContext';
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
        <AdminVenueList onEdit={cy.stub().as('onEdit')} />
      </VenueContext.Provider>
    </MemoryRouter>,
  );
};

describe('AdminVenueList', () => {
  it('Given venues, When the list is shown, Then every venue has an edit button', () => {
    mountAdminVenueList();

    cy.getByRole('button', { name: 'Ändra Havsutsikten' }).should('be.visible');
    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).should('be.visible');
  });

  it('Given the list is shown, When the admin clicks edit, Then onEdit is called with that venue', () => {
    mountAdminVenueList();

    cy.getByRole('button', { name: 'Ändra Kajplatsen' }).click();

    cy.get('@onEdit').should('have.been.calledOnceWith', VENUES[1]);
  });
});
