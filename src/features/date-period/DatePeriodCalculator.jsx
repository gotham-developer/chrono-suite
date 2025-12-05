import { useState } from 'react';
import DateField from '../../components/date/DateField.jsx';
import MetricCard from '../../components/ui/MetricCard.jsx';
import { calculateExactYMD } from './periodUtils.js';

function DatePeriodCalculator() {
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculate = () => {
    if (!start || !end) {
      setError('Please select both dates.');
      setResult(null);
      return;
    }
    if (end < start) {
      setError('End date must not be earlier than start date.');
      setResult(null);
      return;
    }

    setError('');
    setResult(calculateExactYMD(start, end));
  };

  return (
    <section>
      <h2 className='fs-4 cs-section-title mb-3'>Date Period Calculator</h2>
      <p className='text-muted small mb-4'>Find the exact time between two dates.</p>

      <div className='row g-3'>
        <div className='col-md-6'>
          <DateField
            label='Start Date'
            value={start}
            onChange={setStart}
            showYearDropdown
            showMonthDropdown
            dropdownMode='select'
            helperText='Beginning of period'
          />
        </div>

        <div className='col-md-6'>
          <DateField
            label='End Date'
            value={end}
            onChange={setEnd}
            showYearDropdown
            showMonthDropdown
            dropdownMode='select'
            helperText='End of period'
          />
        </div>
      </div>

      <div className='mt-3 text-center'>
        <button className='btn btn-primary rounded-pill px-4 py-2 fw-semibold' onClick={calculate}>
          Calculate
        </button>
      </div>

      {error && <div className='alert alert-danger mt-3'>{error}</div>}

      {result && !error && (
        <div className='row g-3 mt-3'>
          <div className='col-md-4'>
            <MetricCard label='Years' value={result.years} caption='full years' />
          </div>
          <div className='col-md-4'>
            <MetricCard label='Months' value={result.months} caption='remaining months' />
          </div>
          <div className='col-md-4'>
            <MetricCard label='Days' value={result.days} caption='remaining days' />
          </div>
        </div>
      )}
    </section>
  );
}

export default DatePeriodCalculator;
