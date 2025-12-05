import { useState } from 'react';
import DateField from '../../components/date/DateField.jsx';
import MetricCard from '../../components/ui/MetricCard.jsx';
import { calculateExactYMD } from '../date-period/periodUtils.js';

function AgeCompareCalculator() {
  const [dob1, setDob1] = useState(null);
  const [dob2, setDob2] = useState(null);
  const [diff, setDiff] = useState(null);
  const [error, setError] = useState('');

  const compare = () => {
    if (!dob1 || !dob2) {
      setError('Please enter both dates of birth.');
      setDiff(null);
      return;
    }

    const older = dob1 < dob2 ? 'Person 1' : dob1 > dob2 ? 'Person 2' : 'Both are same age';

    const d1 = dob1 < dob2 ? dob1 : dob2;
    const d2 = dob1 < dob2 ? dob2 : dob1;

    setError('');
    setDiff({
      result: calculateExactYMD(d1, d2),
      older,
    });
  };

  return (
    <section>
      <h2 className='fs-4 cs-section-title mb-3'>Age Difference</h2>
      <p className='text-muted small mb-4'>Compare ages between two dates of birth.</p>

      <div className='row g-3'>
        <div className='col-md-6'>
          <DateField label='Person 1 DOB' value={dob1} onChange={setDob1} maxDate={new Date()} />
        </div>
        <div className='col-md-6'>
          <DateField label='Person 2 DOB' value={dob2} onChange={setDob2} maxDate={new Date()} />
        </div>
      </div>

      <div className='mt-3 text-center'>
        <button className='btn btn-primary rounded-pill px-4 py-2 fw-semibold' onClick={compare}>
          Compare
        </button>
      </div>

      {error && <div className='alert alert-danger mt-3'>{error}</div>}

      {diff && !error && (
        <div className='mt-4'>
          <div className='alert alert-info text-center fw-semibold mb-3'>{diff.older} is older</div>

          <div className='row g-3'>
            <div className='col-md-4'>
              <MetricCard label='Years' value={diff.result.years} />
            </div>
            <div className='col-md-4'>
              <MetricCard label='Months' value={diff.result.months} />
            </div>
            <div className='col-md-4'>
              <MetricCard label='Days' value={diff.result.days} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AgeCompareCalculator;
