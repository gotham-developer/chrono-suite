function EmptyState({ title = 'Nothing to show yet', message }) {
  return (
    <div className='text-center py-5 text-muted'>
      <i className='bi bi-hourglass-split fs-1 mb-3'></i>
      <h5 className='fw-semibold'>{title}</h5>
      {message && <p className='small'>{message}</p>}
    </div>
  );
}

export default EmptyState;
