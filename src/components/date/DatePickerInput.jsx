import { forwardRef } from 'react';

const applyDateMask = (text) => {
  let v = text.replace(/\D/g, '');

  if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
  if (v.length > 5) v = v.slice(0, 5) + '/' + v.slice(5, 9);

  return v.slice(0, 10); // DD/MM/YYYY max length
};

const DatePickerInput = forwardRef(
  ({ displayValue = '', placeholder, onMaskedChange, onIconClick, hasError, ...rest }, ref) => {
    const handleChange = (e) => {
      const masked = applyDateMask(e.target.value);
      onMaskedChange(masked);
    };

    const inputClass = 'form-control ' + (hasError ? 'is-invalid' : '');

    return (
      <div className='input-group' style={{ width: '100%' }}>
        <input
          {...rest}
          ref={ref}
          type='text'
          className={inputClass}
          placeholder={placeholder || 'DD/MM/YYYY'}
          value={displayValue}
          onChange={handleChange}
          onClick={(e) => {
            e.stopPropagation();
            if (rest.onClick) rest.onClick(e);
          }}
          onFocus={(e) => e.target.select()}
          inputMode='numeric'
          autoComplete='off'
        />

        <button
          type='button'
          className='input-group-text border-1'
          onClick={(e) => {
            e.stopPropagation();
            onIconClick();
          }}
          style={{ cursor: 'pointer' }}
          aria-label='Open date picker'>
          <i className='bi bi-calendar-date' />
        </button>
      </div>
    );
  }
);

export default DatePickerInput;
