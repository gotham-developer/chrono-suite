import { useEffect, useRef, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { formatDateToDisplay, parseDisplayToDate } from '../../utils/dateUtils.js';
import DatePickerInput from './DatePickerInput.jsx';

function DateField({
  label,
  value,
  onChange,
  placeholder = 'DD/MM/YYYY',
  className = '',
  helperText,
  errorText,
  ...pickerProps
}) {
  const [displayValue, setDisplayValue] = useState(() => formatDateToDisplay(value));
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef(null);

  useEffect(() => {
    setDisplayValue(formatDateToDisplay(value));
  }, [value]);

  const handleMaskedChange = (masked) => {
    setDisplayValue(masked);
    const parsed = parseDisplayToDate(masked);
    if (parsed) {
      onChange(parsed);
    }
  };

  const handleDateSelect = (date) => {
    onChange(date);
    setDisplayValue(formatDateToDisplay(date));
    setIsOpen(false);
  };

  const hasError = Boolean(errorText);

  return (
    <div className={`mb-3 ${className}`}>
      {label && <label className='form-label fw-semibold mb-2 d-block'>{label}</label>}

      <DatePicker
        ref={pickerRef}
        selected={value}
        onChange={handleDateSelect}
        open={isOpen}
        onClickOutside={() => setIsOpen(false)}
        dateFormat='dd/MM/yyyy'
        customInput={
          <DatePickerInput
            displayValue={displayValue}
            placeholder={placeholder}
            onMaskedChange={handleMaskedChange}
            onIconClick={() => setIsOpen(true)}
            hasError={hasError}
          />
        }
        {...pickerProps}
      />

      {helperText && !hasError && <div className='form-text'>{helperText}</div>}
      {hasError && <div className='text-danger small mt-1'>{errorText}</div>}
    </div>
  );
}

export default DateField;
