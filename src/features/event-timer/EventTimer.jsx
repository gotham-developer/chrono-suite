import { useState } from 'react';
import DateField from '../../components/date/DateField.jsx';
import MetricCard from '../../components/ui/MetricCard.jsx';

function EventTimer() {
  const [eventDate, setEventDate] = useState(null);
  const [stats, setStats] = useState(null);

  const calculate = () => {
    if (!eventDate) return;

    const now = new Date();
    const diffMs = eventDate - now;

    const isFuture = diffMs > 0;
    const absMs = Math.abs(diffMs);

    const days = Math.floor(absMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((absMs / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((absMs / (1000 * 60)) % 60);
    const seconds = Math.floor((absMs / 1000) % 60);

    setStats({
      mode: isFuture ? 'until' : 'since',
      days,
      hours,
      minutes,
      seconds,
      dateString: eventDate.toLocaleDateString(undefined, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    });
  };

  return (
    <section>
      <h2 className='fs-4 cs-section-title mb-3'>Event Timer</h2>
      <p className='text-muted small mb-4'>
        Check how much time has passed since an event or how long until it happens.
      </p>

      <DateField
        label='Event Date'
        value={eventDate}
        onChange={setEventDate}
        showYearDropdown
        showMonthDropdown
        dropdownMode='select'
      />

      <div className='mt-3 text-center'>
        <button className='btn btn-primary rounded-pill px-4 py-2 fw-semibold' onClick={calculate}>
          Calculate
        </button>
      </div>

      {stats && (
        <div className='mt-4'>
          <div className='alert alert-info text-center fw-semibold mb-3'>
            {stats.mode === 'until' ? `Time until ${stats.dateString}` : `Time since ${stats.dateString}`}
          </div>

          <div className='row g-3 mt-2'>
            <div className='col-md-3'>
              <MetricCard label='Days' value={stats.days} />
            </div>
            <div className='col-md-3'>
              <MetricCard label='Hours' value={stats.hours} />
            </div>
            <div className='col-md-3'>
              <MetricCard label='Minutes' value={stats.minutes} />
            </div>
            <div className='col-md-3'>
              <MetricCard label='Seconds' value={stats.seconds} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default EventTimer;
