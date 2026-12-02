import { filterByAvailability } from '../../src/utils/filterByAvailability';

const venues = [
  { venueId: 1 },
  { venueId: 2 },
  { venueId: 3 },
  { venueId: 4 },
  { venueId: 5 },
];

describe('filterByAvailability', () => {
  it('returns all venues when no availability filter is set', () => {
    const result = filterByAvailability(venues, null);
    expect(result).to.deep.equal(venues);
  });

  it('returns only venues whose id is in the list of available venue ids', () => {
    const result = filterByAvailability(venues, [2, 4]);
    expect(result.map((venue) => venue.venueId)).to.deep.equal([2, 4]);
  });

  it('returns an empty array when none of the available ids match a venue', () => {
    const result = filterByAvailability(venues, [99]);
    expect(result).to.deep.equal([]);
  });

  it('returns an empty array when the list of available venue ids is empty', () => {
    const result = filterByAvailability(venues, []);
    expect(result).to.deep.equal([]);
  });

  it('does not modify the original array of venues', () => {
    const copy = [...venues];
    filterByAvailability(venues, [2]);
    expect(venues).to.deep.equal(copy);
  });
});
