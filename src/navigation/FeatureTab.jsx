function FeatureTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'liveAge', label: 'Live Age' },
    { id: 'period', label: 'Date Period' },
    { id: 'eventTimer', label: 'Event Timer' },
  ];

  return (
    <div className='d-flex justify-content-center mb-4'>
      <div className='btn-group rounded-pill bg-white shadow-sm p-1' role='group' aria-label='ChronoSuite feature tabs'>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type='button'
              className={
                'btn fw-semibold px-3 px-md-4 py-2 rounded-pill border-0 ' +
                (isActive ? 'btn-primary' : 'btn-outline-primary bg-transparent')
              }
              onClick={() => setActiveTab(tab.id)}
              style={{ transition: 'all 0.15s ease-in-out' }}>
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default FeatureTabs;
