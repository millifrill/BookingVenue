import { useState } from 'react';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import type { BlockedTime } from '../../types/BlockedTime';
import { ChevronDown, Trash } from 'react-bootstrap-icons';
import type { Venue } from '../../types/Venue';

export default function BlockedTimeList({
  allBlockings,
  venue,
}: {
  allBlockings: BlockedTime[];
  venue: Venue;
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  function deleteBlockedTime() {}

  return (
    <>
      {allBlockings.length === 0 ? (
        <p>Det finns inga blockeringar för {venue.name}</p>
      ) : (
        <ListGroup variant='flush'>
          {allBlockings.map((blocking) => (
            <ListGroup.Item>
              <div>
                <Collapse in={isExpanded}>
                  <div id={`blocking-${blocking.blockedTimeId}`}>
                    {blocking.startTime}-{blocking.endTime}
                    {blocking.reason}
                  </div>
                </Collapse>
                <div>
                  <Button
                    onClick={() => setIsExpanded(!isExpanded)}
                    aria-controls={`blocking-${blocking.blockedTimeId}`}
                    aria-expanded={isExpanded}
                    variant='outline-primary'
                    className='btn btn-outline'>
                    <ChevronDown />
                  </Button>
                </div>
                <Button
                  onClick={() => deleteBlockedTime()}
                  variant='outline-danger'>
                  <Trash /> Ta bort
                </Button>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </>
  );
}
