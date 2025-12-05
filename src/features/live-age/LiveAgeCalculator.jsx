import { useEffect, useState } from 'react';
import DateField from '../../components/date/DateField.jsx';
import { calculateLiveAge } from './liveAgeUtils.js';

function LiveAgeCalculator() {
  const [dob, setDob] = useState(null);
  const [ageData, setAgeData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!dob) {
      queueMicrotask(() => {
        setAgeData(null);
        setError('');
      });
      return;
    }

    const updateAge = () => {
      const now = new Date();
      if (now < dob) {
        setError('Date of birth cannot be in the future.');
        setAgeData(null);
        return;
      }

      setError('');
      const result = calculateLiveAge(dob);
      setAgeData({
        ...result,
        nextBirthday: computeNextBirthday(now, dob),
      });
    };

    updateAge();
    const timerId = setInterval(updateAge, 1000);

    return () => clearInterval(timerId);
  }, [dob]);

  const pad = (v) => String(v).padStart(2, '0');

  return (
    <section>
      <h2 className='fs-4 cs-section-title mb-3'>Live Age Calculator</h2>
      <p className='text-muted small mb-4'>
        Watch your age grow in real time and explore detailed life statistics from your date of birth.
      </p>

      <DateField
        label='Date of Birth'
        value={dob}
        onChange={setDob}
        placeholder='DD/MM/YYYY'
        maxDate={new Date()}
        showYearDropdown
        showMonthDropdown
        dropdownMode='select'
        helperText='We never store this; it is used only in your browser.'
        errorText={error || undefined}
      />

      {error && !ageData && <div className='alert alert-danger mt-3 mb-0'>{error}</div>}

      {ageData && !error && (
        <div className='mt-4'>
          {/* Live age card */}
          <div className='card border-0 shadow-sm mb-3'>
            <div className='card-body'>
              <div className='cs-chip mb-2'>Live Age</div>
              <div className='fs-5'>
                <strong>{ageData.years}</strong> Years,&nbsp;
                <strong>{ageData.months}</strong> Months,&nbsp;
                <strong>{ageData.days}</strong> Days,&nbsp;
                <strong>{pad(ageData.hours)}</strong> Hours,&nbsp;
                <strong>{pad(ageData.minutes)}</strong> Minutes,&nbsp;
                <strong>{pad(ageData.seconds)}</strong> Seconds
              </div>
            </div>
          </div>

          {/* Next birthday insight */}
          {ageData.nextBirthday && (
            <div className='card border-0 shadow-sm mb-3'>
              <div className='card-body d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3'>
                <div>
                  <div className='cs-chip mb-2'>Next Birthday</div>
                  <div className='fw-semibold'>{ageData.nextBirthday.dateString}</div>
                  <div className='text-muted small'>
                    {ageData.nextBirthday.weekday} · You will turn {ageData.nextBirthday.turningAge}
                  </div>
                </div>
                <div className='text-end'>
                  <div className='fw-semibold'>{ageData.nextBirthday.daysRemaining} days</div>
                  <div className='text-muted small'>remaining until next birthday</div>
                </div>
              </div>
            </div>
          )}

          {/* Life stats cards */}
          <div className='row g-3'>
            {buildLifeStatCards(ageData).map((stat) => (
              <div className='col-6 col-md-3' key={stat.label}>
                <div className='card border-0 shadow-sm h-100'>
                  <div className='card-body text-center py-3'>
                    <div className='cs-chip mb-2'>{stat.label}</div>
                    <div className='fw-semibold'>{stat.value}</div>
                    <div className='text-muted small'>{stat.caption}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* Helpers */
function computeNextBirthday(now, dob) {
  const currentYear = now.getFullYear();
  let next = new Date(currentYear, dob.getMonth(), dob.getDate());

  if (next < now) {
    next = new Date(currentYear + 1, dob.getMonth(), dob.getDate());
  }

  const diffMs = next.getTime() - now.getTime();
  const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  const weekday = next.toLocaleDateString(undefined, {
    weekday: 'long',
  });
  const dateString = next.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const turningAge = next.getFullYear() - dob.getFullYear();

  return {
    nextDate: next,
    daysRemaining,
    weekday,
    dateString,
    turningAge,
  };
}

function buildLifeStatCards(ageData) {
  return [
    {
      label: 'Years',
      value: ageData.totalYears,
      caption: 'approximate total years',
    },
    {
      label: 'Months',
      value: ageData.totalMonths,
      caption: 'approximate total months',
    },
    {
      label: 'Weeks',
      value: ageData.totalWeeks,
      caption: 'weeks lived',
    },
    {
      label: 'Days',
      value: ageData.totalDays,
      caption: 'days experienced',
    },
    {
      label: 'Hours',
      value: ageData.totalHours.toLocaleString(),
      caption: 'hours of life',
    },
    {
      label: 'Minutes',
      value: ageData.totalMinutes.toLocaleString(),
      caption: 'minutes elapsed',
    },
    {
      label: 'Seconds',
      value: ageData.totalSeconds.toLocaleString(),
      caption: 'total seconds so far',
    },
  ];
}

export default LiveAgeCalculator;
