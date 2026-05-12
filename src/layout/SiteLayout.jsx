import { NavLink, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const navItems = [
  ['Home One', '/'], ['Home Two', '/home-two'], ['Home Three', '/home-three'], ['Room', '/room'], ['Services', '/services'], ['Blog', '/blog'],
];

export default function SiteLayout() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div>
      <header className="topbar py-2 text-white text-center">Luxury Hospitality React Template</header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success sticky-top">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">Lucxorio</NavLink>
          <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#mainNav"><span className="navbar-toggler-icon" /></button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto gap-lg-2">
              {navItems.map(([label, href]) => <li key={label} className="nav-item"><NavLink className="nav-link" to={href}>{label}</NavLink></li>)}
            </ul>
          </div>
        </div>
      </nav>

      <main><Outlet /></main>

      <section className="bg-dark py-4">
        <div className="container text-white">
          <Swiper modules={[Autoplay]} slidesPerView={1} autoplay={{ delay: 2500 }} loop>
            {['Retina-ready design', '100% responsive layout', 'SEO-friendly structure'].map((text) => (
              <SwiperSlide key={text}><p className="text-center mb-0">{text}</p></SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <footer className="footer py-5 text-white">
        <div className="container d-flex justify-content-between flex-wrap gap-3">
          <div>© 2026 Lucxorio. All rights reserved.</div>
          <div className="d-flex gap-3"><i className="fab fa-facebook" /><i className="fab fa-instagram" /><i className="fab fa-x-twitter" /></div>
        </div>
      </footer>
    </div>
  );
}
