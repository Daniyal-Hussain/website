import { Link } from 'react-router-dom';

const quickLinks = [
  ['About', '/about'],
  ['Booking', '/booking'],
  ['Room List', '/room-list'],
  ['Services', '/services'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
];

export default function PageTemplate({ title, subtitle }) {
  return (
    <>
      <section className="hero-section text-white d-flex align-items-center">
        <div className="container py-5" data-aos="fade-up">
          <h1 className="display-4 fw-bold">{title}</h1>
          <p className="lead mb-0">{subtitle}</p>
        </div>
      </section>
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {quickLinks.map(([label, href]) => (
              <div key={label} className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body">
                    <h5>{label}</h5>
                    <p className="text-muted small">Discover premium hospitality content.</p>
                    <Link to={href} className="btn btn-outline-success btn-sm">Open page</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
