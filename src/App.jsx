import { useState } from 'react';
import AgeCompareCalculator from './features/age-compare/AgeCompareCalculator.jsx';
import DatePeriodCalculator from './features/date-period/DatePeriodCalculator.jsx';
import EventTimer from './features/event-timer/EventTimer.jsx';
import LiveAgeCalculator from './features/live-age/LiveAgeCalculator.jsx';
import MainLayout from './layout/MainLayout.jsx';
import FeatureTabs from './navigation/FeatureTab.jsx';

function App() {
  const [activeTab, setActiveTab] = useState('liveAge');

  const renderFeature = () => {
    switch (activeTab) {
      case 'liveAge':
        return <LiveAgeCalculator />;
      case 'period':
        return <DatePeriodCalculator />;
      case 'ageCompare':
        return <AgeCompareCalculator />;
      case 'eventTimer':
        return <EventTimer />;
      default:
        return <LiveAgeCalculator />;
    }
  };

  return (
    <MainLayout>
      {/* Navigation Tabs */}
      <FeatureTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Feature Screen */}
      {renderFeature()}
    </MainLayout>
  );
}

export default App;
