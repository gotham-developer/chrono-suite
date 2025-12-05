function MetricCard({ label, value, caption }) {
  return (
    <div className='card border-0 shadow-sm h-100'>
      <div className='card-body text-center py-3'>
        <div className='cs-chip mb-2'>{label}</div>
        <div className='fw-semibold'>{value}</div>
        {caption && <div className='text-muted small'>{caption}</div>}
      </div>
    </div>
  );
}

export default MetricCard;
