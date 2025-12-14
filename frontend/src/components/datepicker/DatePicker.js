import React, { useState, useRef, useEffect } from 'react';
import './DatePicker.css';

const DatePicker = ({
  value,
  onChange,
  placeholder = 'Select date',
  format = 'MM/DD/YYYY',
  minDate,
  maxDate,
  disabled = false,
  required = false,
  label,
  error,
  clearable = true,
  position = 'auto'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(value || new Date());
  const [inputValue, setInputValue] = useState('');
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Format date according to format
  const formatDate = (date) => {
    if (!date) return '';

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    switch (format) {
      case 'DD/MM/YYYY':
        return `${day}/${month}/${year}`;
      case 'YYYY-MM-DD':
        return `${year}-${month}-${day}`;
      case 'MM/DD/YYYY':
      default:
        return `${month}/${day}/${year}`;
    }
  };

  // Update input when value changes
  useEffect(() => {
    setInputValue(formatDate(value || null));
  }, [value, format]);

  const getCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const isSameDay = (date1, date2) => {
    if (!date1 || !date2) return false;
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const isToday = (date) => {
    if (!date) return false;
    return isSameDay(date, new Date());
  };

  const isSelected = (date) => {
    if (!date || !value) return false;
    return isSameDay(date, value);
  };

  const isDisabled = (date) => {
    if (!date) return true;
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const handleDateClick = (date) => {
    if (isDisabled(date)) return;
    onChange(date);
    setIsOpen(false);
  };

  const handleInputClick = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange(null);
    setInputValue('');
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentMonth(today);
    if (!isDisabled(today)) {
      onChange(today);
      setIsOpen(false);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getDropdownPosition = () => {
    if (position !== 'auto') return position;

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      return spaceBelow < 400 && spaceAbove > spaceBelow ? 'top' : 'bottom';
    }

    return 'bottom';
  };

  const calendarDays = getCalendarDays();
  const dropdownPosition = getDropdownPosition();

  return (
    <div className={`datepicker-wrapper ${disabled ? 'disabled' : ''}`} ref={containerRef}>
      {label && (
        <label className="datepicker-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}

      <div className={`datepicker-input-container ${error ? 'error' : ''} ${isOpen ? 'open' : ''}`}>
        <input
          ref={inputRef}
          type="text"
          className="datepicker-input"
          value={inputValue}
          placeholder={placeholder}
          onClick={handleInputClick}
          readOnly
          disabled={disabled}
          required={required}
        />

        <div className="datepicker-icons">
          {clearable && value && !disabled && (
            <button
              type="button"
              className="datepicker-clear"
              onClick={handleClear}
              title="Clear"
            >
              ✕
            </button>
          )}
          <button
            type="button"
            className="datepicker-toggle"
            onClick={handleInputClick}
            disabled={disabled}
            title="Open calendar"
          >
            📅
          </button>
        </div>
      </div>

      {error && <span className="datepicker-error">{error}</span>}

      {isOpen && !disabled && (
        <div className={`datepicker-dropdown ${dropdownPosition}`}>
          <div className="datepicker-header">
            <button
              type="button"
              className="datepicker-nav-btn"
              onClick={goToPreviousMonth}
              title="Previous Month"
            >
              ‹
            </button>

            <div className="datepicker-title">
              <span className="datepicker-month">{monthNames[currentMonth.getMonth()]}</span>
              <span className="datepicker-year">{currentMonth.getFullYear()}</span>
            </div>

            <button
              type="button"
              className="datepicker-nav-btn"
              onClick={goToNextMonth}
              title="Next Month"
            >
              ›
            </button>
          </div>

          <button type="button" className="datepicker-today-btn" onClick={goToToday}>
            Today
          </button>

          <div className="datepicker-calendar">
            <div className="datepicker-weekdays">
              {dayNames.map(day => (
                <div key={day} className="datepicker-weekday">
                  {day}
                </div>
              ))}
            </div>

            <div className="datepicker-days">
              {calendarDays.map((date, index) => (
                <button
                  type="button"
                  key={index}
                  className={`datepicker-day ${!date ? 'empty' : ''} ${
                    date && isToday(date) ? 'today' : ''
                  } ${date && isSelected(date) ? 'selected' : ''} ${
                    date && isDisabled(date) ? 'disabled' : ''
                  }`}
                  onClick={() => date && handleDateClick(date)}
                  disabled={!date || isDisabled(date)}
                >
                  {date && date.getDate()}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
