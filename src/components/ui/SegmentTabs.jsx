function SegmentTabs({ items, active, onChange }) {
  return (
    <div className='btn-group rounded-pill bg-white shadow-sm p-1'>
      {items.map((item) => (
        <button
          key={item.id}
          className={
            'btn fw-semibold px-3 py-2 rounded-pill border-0 ' +
            (active === item.id ? 'btn-primary' : 'btn-outline-primary')
          }
          onClick={() => onChange(item.id)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default SegmentTabs;
