import EditVenue from '../../src/components/EditVenue/EditVenue';
import { VenueContext } from '../../src/context/VenueContext/useVenueContext';
import { AdminAuthContext } from '../../src/context/AdminContext/useAdminContext';
import type { Venue } from '../../src/types/Venue';
import { API_URL } from '../../src/utils/constants';

const makeVenue = (overrides: Partial<Venue>): Venue => ({
  venueId: 7,
  cityId: 2,
  name: 'Havsutsikten',
  cityName: 'Malmö',
  street: 'Storgatan 1',
  postalNumber: '21122',
  description: 'Nära havet',
  space: 120,
  capacity: 40,
  pricePerHour: 900,
  imageURL: 'https://example.com/hav.jpg',
  amenities: [],
  ...overrides,
});

const VENUE = makeVenue({});
const VENUES = [
  VENUE,
  makeVenue({ venueId: 8, cityId: 1, cityName: 'Göteborg' }),
];

const mountEditVenue = () => {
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
          allVenues: VENUES,
          errorMsg: null,
          setErrorMsg: cy.stub(),
          setAllVenues: cy.stub(),
          alert: null,
          setAlert: cy.stub(),
          reloadVenues: cy.stub().as('reloadVenues'),
        }}>
        <EditVenue venue={VENUE} />
      </VenueContext.Provider>
    </AdminAuthContext.Provider>,
  );
};

const changeNameAndSave = () => {
  cy.getByRole('textbox', { name: 'Namn' }).clear().type('Havsutsikten 2');
  cy.getByRole('button', { name: 'Spara ändringar' }).click();
};

describe('EditVenue', () => {
  it('Given a venue, When the editor is shown, Then the form is filled with the venue information', () => {
    mountEditVenue();

    cy.getByRole('textbox', { name: 'Namn' }).should(
      'have.value',
      'Havsutsikten',
    );
    cy.getByRole('textbox', { name: 'Gatuadress' }).should(
      'have.value',
      'Storgatan 1',
    );
    cy.getByRole('button', { name: 'Spara ändringar' }).should('be.visible');
  });

  it('Given a changed name, When the admin saves, Then the venue is updated with the token, a confirmation is shown and the list is reloaded', () => {
    cy.intercept('PUT', `${API_URL}/venue/7`, {
      statusCode: 200,
      body: { message: 'Venue was updated successfully', success: true },
    }).as('updateVenue');
    mountEditVenue();

    changeNameAndSave();

    cy.wait('@updateVenue').then((interception) => {
      expect(interception.request.headers['authorization']).to.equal(
        'Bearer test-token',
      );
      expect(interception.request.body).to.deep.equal({
        cityId: 2,
        name: 'Havsutsikten 2',
        street: 'Storgatan 1',
        postalNumber: '21122',
        description: 'Nära havet',
        space: 120,
        capacity: 40,
        pricePerHour: 900,
        imageURL: 'https://example.com/hav.jpg',
      });
    });
    cy.contains('Lokalen har uppdaterats').should('be.visible');
    cy.get('@reloadVenues').should('have.been.calledOnce');
  });

  it('Given the server fails, When the admin saves, Then an error is shown and the list is not reloaded', () => {
    cy.intercept('PUT', `${API_URL}/venue/7`, { statusCode: 500, body: {} }).as(
      'updateVenue',
    );
    mountEditVenue();

    changeNameAndSave();

    cy.wait('@updateVenue');
    cy.contains('Något gick fel, försök igen').should('be.visible');
    cy.get('@reloadVenues').should('not.have.been.called');
  });

  it('Given the token has expired, When the admin saves, Then the admin is logged out and told to log in again', () => {
    cy.intercept('PUT', `${API_URL}/venue/7`, { statusCode: 403, body: {} }).as(
      'updateVenue',
    );
    mountEditVenue();

    changeNameAndSave();

    cy.wait('@updateVenue');
    cy.get('@setToken').should('have.been.calledWith', null);
    cy.get('@setIsLoggedIn').should('have.been.calledWith', false);
    cy.contains('Du är inte längre inloggad, logga in igen').should(
      'be.visible',
    );
    cy.get('@reloadVenues').should('not.have.been.called');
  });
});
