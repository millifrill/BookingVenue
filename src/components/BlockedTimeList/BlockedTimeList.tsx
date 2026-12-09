import { useState } from 'react';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import type { BlockedTime } from '../../types/BlockedTime';

export default function BlockedTimeList({
  allBlockings,
}: {
  allBlockings: BlockedTime[];
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <ListGroup variant='flush'>
        {allBlockings.map((blocking) => (
          <ListGroup.Item>
            <div>
              <Collapse in={isExpanded}>
                <div id='example-collapse-text'>{blocking.reason}</div>
              </Collapse>
              <div></div>
              <Button
                onClick={() => setIsExpanded(!isExpanded)}
                aria-controls='example-collapse-text'
                aria-expanded={isExpanded}>
                Ta bort blockering
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
      <Button
        onClick={() => setIsExpanded(!isExpanded)}
        aria-controls='example-collapse-text'
        aria-expanded={isExpanded}>
        Lägg till blockering
      </Button>
    </>
  );
}
