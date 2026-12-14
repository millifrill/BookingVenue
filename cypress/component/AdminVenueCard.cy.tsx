import AdminVenueCard from '../../src/components/AdminVenueCard/AdminVenueCard';
import type { Venue } from '../../src/types/Venue';
import { faker } from '@faker-js/faker';
import { AdminAuthContext } from '../../src/context/AdminContext/useAdminContext';
import { VenueContext } from '../../src/context/VenueContext/useVenueContext';
import { imageSrc } from '../../src/utils/imageSrc';

const fakeVenue = (): Venue => ({
  venueId: faker.number.int({ min: 1, max: 1000 }),
  cityId: faker.number.int({ min: 1, max: 1000 }),
  name: faker.company.name(),
  cityName: faker.location.city(),
  street: faker.location.streetAddress(),
  postalNumber: faker.location.zipCode('#####'),
  description: faker.lorem.sentences(3),
  space: faker.number.int({ min: 1, max: 1000 }),
  capacity: faker.number.int({ min: 1, max: 1000 }),
  pricePerHour: faker.number.int({ min: 1, max: 1000 }),
  imageURL:
    'https://images.pexels.com/photos/17294774/pexels-photo-17294774.jpeg',
  amenities: [],
});

const venue = fakeVenue();

const mountAdminVenueCard = () => {
  cy.mount(
    <AdminAuthContext.Provider
      value={{
        isLoggedIn: true,
        setIsLoggedIn: cy.stub().as('setIsLoggedIn'),
        token: 'test-token',
        setToken: cy.stub().as('setToken'),
      }}>
      <VenueContext.Provider
        value={{
          allVenues: [venue],
          errorMsg: null,
          setErrorMsg: cy.stub(),
          setAllVenues: cy.stub(),
          alert: null,
          setAlert: cy.stub(),
          reloadVenues: cy.stub(),
        }}>
        <AdminVenueCard venue={venue} />
      </VenueContext.Provider>
    </AdminAuthContext.Provider>,
  );
};

describe('AdminVenueCard', () => {
  beforeEach(() => {
    mountAdminVenueCard();
  });
  it('displays correct venue information', () => {
    cy.getByRole('img', { name: venue.name })
      .should('have.attr', 'src', imageSrc(fakeVenue().imageURL, 'medium'))
      .and('be.visible');
    cy.getByRole('heading', { name: venue.name }).should('be.visible');
    cy.contains(
      `${venue.street}, ${venue.postalNumber} ${venue.cityName}`,
    ).should('be.visible');
  });
  it('displays the action buttons', () => {
    cy.getByRole('button', { name: `Blockeringar för ${venue.name}` })
      .should('have.text', ' Blockeringar')
      .and('have.class', 'btn')
      .and('be.visible');

    cy.getByRole('button', { name: `Ändra ${venue.name}` })
      .should('have.text', ' Ändra')
      .and('have.class', 'btn')
      .and('be.visible');

    cy.getByRole('button', { name: `Ta bort ${venue.name}` })
      .should('have.text', ' Ta bort')
      .and('have.class', 'btn')
      .and('be.visible');
  });
});
