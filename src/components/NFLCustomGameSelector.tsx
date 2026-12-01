import React, { useState } from 'react';
import { format } from 'date-fns';
import { stadiumLocalToUTC } from '../utils/stadiumTime';
import { FootballIcon } from './Icons';
import './NFLCustomGameSelector.css';

interface NFLCustomGameSelectorProps {
  selectedVenue: any;
  onGameSelect: (game: any, customDateTime: Date | null) => void;
  /** The schedule didn't load. Otherwise it did, and lists no games. */
  scheduleFailed?: boolean;
  initialDate?: string;
  initialTime?: string;
}

const NFLCustomGameSelector: React.FC<NFLCustomGameSelectorProps> = ({
  selectedVenue,
  onGameSelect,
  scheduleFailed = false,
  initialDate = format(new Date(), 'yyyy-MM-dd'),
  initialTime = '13:00',
}) => {
  const [gameDate, setGameDate] = useState(initialDate);
  const [gameTime, setGameTime] = useState(initialTime);

  // A cleared field, or a year of five digits, isn't a date to show or use.
  const selected = new Date(`${gameDate}T${gameTime}`);
  const isDate = !Number.isNaN(selected.getTime());

  const handleApply = () => {
    if (isDate && selectedVenue) {
      const dateTime = stadiumLocalToUTC(
        gameDate,
        gameTime,
        selectedVenue.timezone || 'UTC',
      );
      onGameSelect(null, dateTime);
    }
  };

  return (
    <div className="nfl-custom-game-selector">
      <div className="custom-game-header">
        <span className="nfl-selector-icon-well">
          <FootballIcon size={18} />
        </span>
        <h3>Select Game Date &amp; Time</h3>
        <p>
          {scheduleFailed
            ? 'NFL schedule data is currently unavailable.'
            : 'No upcoming games are listed for this stadium.'}{' '}
          Please select a date and time for shade calculations.
        </p>
      </div>

      <div className="custom-game-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="game-date">Game Date:</label>
            <input
              id="game-date"
              type="date"
              value={gameDate}
              onChange={(e) => setGameDate(e.target.value)}
              className="date-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="game-time">Game Time (local):</label>
            <input
              id="game-time"
              type="time"
              value={gameTime}
              onChange={(e) => setGameTime(e.target.value)}
              className="time-input"
            />
          </div>
        </div>

        <div className="venue-info">
          <p>
            <strong>Venue:</strong> {selectedVenue?.name}
          </p>
          {isDate && (
            <p className="tabular-nums">
              <strong>Selected:</strong> {format(selected, 'EEEE, MMMM d, yyyy')} at {format(selected, 'h:mm a')}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleApply}
          className="apply-button"
          disabled={!isDate || !selectedVenue}
        >
          Calculate Shade
        </button>
      </div>
    </div>
  );
};

export default NFLCustomGameSelector;
