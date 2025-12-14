import React, { useState } from 'react';
import DatePicker from './DatePicker';
import './DateRangePicker.css';

const DateRangePicker = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  startLabel = 'Start Date',
  endLabel = 'End Date',
  startPlaceholder = 'Select start date',
  endPlaceholder = 'Select end date',
  format = 'MM/DD/YYYY',
  disabled = false,
  required = false,
  error
}) => {
  const [startError, setStartError] = useState('');
  const [endError, setEndError] = useState('');

  const handleStartDateChange = (date) => {
    setStartError('');
    onStartDateChange(date);

    // Validate range
    if (date && endDate && date > endDate) {
      setStartError('Start date must be before end date');
    }
  };

  const handleEndDateChange = (date) => {
    setEndError('');
    onEndDateChange(date);

    // Validate range
    if (date && startDate && date < startDate) {
      setEndError('End date must be after start date');
    }
  };

  const calculateDuration = () => {
    if (!startDate || !endDate) return '';

    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return '1 day';
    if (diffDays === 1) return '2 days';
    return `${diffDays + 1} days`;
  };

  return (
    <div className="daterange-picker">
      {error && <div className="daterange-error-global">{error}</div>}

      <div className="daterange-inputs">
        <div className="daterange-input-group">
          <DatePicker
            value={startDate}
            onChange={handleStartDateChange}
            label={startLabel}
            placeholder={startPlaceholder}
            format={format}
            maxDate={endDate || undefined}
            disabled={disabled}
            required={required}
            error={startError}
          />
        </div>

        <div className="daterange-separator">
          <span className="daterange-arrow">→</span>
        </div>

        <div className="daterange-input-group">
          <DatePicker
            value={endDate}
            onChange={handleEndDateChange}
            label={endLabel}
            placeholder={endPlaceholder}
            format={format}
            minDate={startDate || undefined}
            disabled={disabled}
            required={required}
            error={endError}
          />
        </div>
      </div>

      {/* Optional duration display */}
      {/* {startDate && endDate && !startError && !endError && (
        <div className="daterange-info">
          <span className="daterange-duration">
            Duration: <strong>{calculateDuration()}</strong>
          </span>
        </div>
      )} */}
    </div>
  );
};

export default DateRangePicker;
