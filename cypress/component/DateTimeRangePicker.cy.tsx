import DateTimeRangePicker, {
  DateTimeRangePickerValue,
} from '../../src/components/DateTimeRangePicker/DateTimeRangePicker';
import { todayDateIso } from '../../src/utils/formatDate';

const mountFilter = (value: DateTimeRangePickerValue) => {
  const onChange = cy.stub().as('onChange');
  cy.mount(
    <DateTimeRangePicker
      value={value}
      onChange={onChange}
    />,
  );
};

describe('DateTimeRangePicker', () => {
  beforeEach(() => {
    cy.clock(new Date(2026, 11, 21, 9, 57));
  });

  it('has a fieldset labeled that is visually hidden', () => {
    mountFilter({ date: '', from: '', to: '' });

    cy.contains('legend', 'Datum och tid')
      .should('exist')
      .and('have.class', 'visually-hidden');
  });

  it('disables the time selects when no date is chosen', () => {
    mountFilter({ date: '', from: '', to: '' });

    cy.getByRole('combobox', { name: 'Från' }).should('be.disabled');
    cy.getByRole('combobox', { name: 'Till' }).should('be.disabled');
  });

  it('enables the time selects when a date is chosen', () => {
    mountFilter({ date: '2026-12-30', from: '', to: '' });

    cy.getByRole('combobox', { name: 'Från' }).should('be.enabled');
    cy.getByRole('combobox', { name: 'Till' }).should('be.enabled');
  });

  it('sets the min date of the date input to today', () => {
    mountFilter({ date: '', from: '', to: '' });

    cy.get("[data-cy='date']").should('have.attr', 'min', todayDateIso());
  });

  it('calls onChange with the selected date when a date is chosen', () => {
    mountFilter({ date: '', from: '', to: '' });

    cy.get("[data-cy='date']").type('2026-12-30');
    cy.get('@onChange').should('have.been.calledOnceWith', {
      date: '2026-12-30',
      from: '',
      to: '',
    });
  });

  it('calls onChange when a date and from is chosen', () => {
    mountFilter({ date: '2026-12-30', from: '', to: '' });

    cy.getByRole('combobox', { name: 'Från' }).select('10:00');
    cy.get('@onChange').should('have.been.calledOnceWith', {
      date: '2026-12-30',
      from: '10:00',
      to: '',
    });
  });

  it('calls onChange when a date, from and to is chosen', () => {
    mountFilter({ date: '2026-12-30', from: '10:00', to: '' });

    cy.getByRole('combobox', { name: 'Till' }).select('12:00');
    cy.get('@onChange').should('have.been.calledOnceWith', {
      date: '2026-12-30',
      from: '10:00',
      to: '12:00',
    });
  });

  it('disables all hours earlier than and including the from time in the to select', () => {
    mountFilter({ date: '2026-12-30', from: '10:00', to: '' });

    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="10:00"]')
      .should('be.disabled');
    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="09:00"]')
      .should('be.disabled');
    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="11:00"]')
      .should('be.enabled');
  });

  it('disables all hours later than and including the to time in the from select', () => {
    mountFilter({ date: '2026-12-30', from: '', to: '17:00' });

    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="17:00"]')
      .should('be.disabled');
    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="18:00"]')
      .should('be.disabled');
    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="15:00"]')
      .should('be.enabled');
  });

  it('disables past hours in the from and to selects when the chosen date is today', () => {
    mountFilter({ date: '2026-12-21', from: '', to: '' });

    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="09:00"]')
      .should('be.disabled');
    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="09:00"]')
      .should('be.disabled');
    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="11:00"]')
      .should('be.enabled');
    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="11:00"]')
      .should('be.enabled');
  });

  it('does not disable past hours in the from and to selects when the chosen date is in the future', () => {
    mountFilter({ date: '2026-12-30', from: '', to: '' });

    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="09:00"]')
      .should('be.enabled');
    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="09:00"]')
      .should('be.enabled');
    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="11:00"]')
      .should('be.enabled');
    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="11:00"]')
      .should('be.enabled');
  });

  it('shows 06:00-22:00 in the from select and 07:00-23:00 in the to select', () => {
    mountFilter({ date: '2026-12-30', from: '', to: '' });

    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="06:00"]')
      .should('exist');
    cy.getByRole('combobox', { name: 'Från' })
      .find('option[value="23:00"]')
      .should('not.exist');
    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="06:00"]')
      .should('not.exist');
    cy.getByRole('combobox', { name: 'Till' })
      .find('option[value="23:00"]')
      .should('exist');
  });
});
