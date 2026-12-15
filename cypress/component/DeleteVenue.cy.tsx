import DeleteVenue from '../../src/components/DeleteVenue/DeleteVenue';
import { VenueContext } from '../../src/context/VenueContext/useVenueContext';
import { AdminAuthContext } from '../../src/context/AdminContext/useAdminContext';
import type { Venue } from '../../src/types/Venue';
import { API_URL } from '../../src/utils/constants';
import { faker } from '@faker-js/faker';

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
  imageURL: faker.image.url(),
  amenities: [],
});

const venue = fakeVenue();

const mountDeleteVenue = () => {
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
          setAllVenues: cy.stub().as('setAllVenues'),
          alert: null,
          setAlert: cy.stub().as('setAlert'),
          reloadVenues: cy.stub(),
        }}>
        <DeleteVenue venue={venue} />
      </VenueContext.Provider>
    </AdminAuthContext.Provider>,
  );
};

const clickDelete = () => {
  cy.getByRole('button', { name: `Ta bort ${venue.name}` }).click();
};

describe('DeleteVenue', () => {
  beforeEach(() => {
    mountDeleteVenue();
  });

  it('shows delete button', () => {
    cy.getByRole('button', { name: `Ta bort ${venue.name}` }).should(
      'be.visible',
    );
  });

  it('removes and alerts about venue when button is clicked as active admin', () => {
    cy.intercept('DELETE', `${API_URL}/venue/${venue.venueId}`, {
      body: { success: true },
      statusCode: 200,
    }).as('deleteVenue');

    clickDelete();
    cy.wait('@deleteVenue').then((interception) => {
      expect(interception.request.headers['authorization']).to.equal(
        'Bearer test-token',
      );
      cy.get('@setAlert').should('have.been.calledOnceWith', {
        variant: 'success',
        text: `Borttagning lyckades. ${venue.name} togs bort.`,
      });
      cy.get('@setAllVenues').should('have.been.calledOnce');
    });
  });

  it('does not remove and shows alert when venue has active bookings', () => {
    cy.intercept('DELETE', `${API_URL}/venue/${venue.venueId}`, {
      body: { error: 'Venue has active bookings', success: false },
      statusCode: 409,
    }).as('deleteVenue');

    clickDelete();
    cy.wait('@deleteVenue').then(() => {
      cy.get('@setAlert').should('have.been.calledOnceWith', {
        variant: 'danger',
        text: `Borttagning misslyckades. ${venue.name} har aktiva bokningar.`,
      });
    });
    cy.get('@setAllVenues').should('not.have.been.called');
  });
});
