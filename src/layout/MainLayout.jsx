function MainLayout({ children }) {
  return (
    <div className='min-vh-100 d-flex justify-content-center py-4'>
      <div className='container' style={{ maxWidth: '960px' }}>
        {/* App bar */}
        <header className='mb-4'>
          <nav className='navbar bg-white rounded-4 shadow-sm px-4 py-3'>
            <span className='navbar-brand mb-0 h4 d-flex align-items-center gap-2'>
              <span
                className='rounded-circle d-inline-flex align-items-center justify-content-center'
                style={{
                  width: 32,
                  height: 32,
                  backgroundColor: 'rgba(103, 80, 164, 0.12)',
                  color: '#6750a4',
                  fontWeight: 700,
                }}>
                C
              </span>
              <span>ChronoSuite</span>
            </span>
            <span className='text-muted small'>Precision time &amp; date utilities</span>
          </nav>
        </header>

        <main className='cs-card p-4 p-md-5'>{children}</main>

        <footer className='mt-4 text-center text-muted small'>
          &copy; {new Date().getFullYear()} ChronoSuite · Time &amp; Date Intelligence
        </footer>
      </div>
    </div>
  );
}

export default MainLayout;
