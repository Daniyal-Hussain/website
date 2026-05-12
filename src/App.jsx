import { Routes, Route } from 'react-router-dom';
import SiteLayout from './layout/SiteLayout';
import {
  HomeOne,
  HomeTwo,
  HomeThree,
  About,
  Blog,
  BlogDetails,
  BlogStandard,
  Booking,
  ComingSoon,
  Contact,
  ErrorPage,
  Facilities,
  Faq,
  ForgetPassword,
  Gallery,
  Login,
  Offer,
  OfferDetails,
  Pricing,
  Restaurant,
  Room,
  RoomDetails,
  RoomList,
  Services,
  ServicesDetails,
  ServicesList,
  SignUp,
  Team,
  TeamDetails,
  Testimonials,
} from './pages';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomeOne />} />
        <Route path="/home-two" element={<HomeTwo />} />
        <Route path="/home-three" element={<HomeThree />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        <Route path="/blog-standard" element={<BlogStandard />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/error" element={<ErrorPage />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/login" element={<Login />} />
        <Route path="/offer" element={<Offer />} />
        <Route path="/offer-details" element={<OfferDetails />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/restaurant" element={<Restaurant />} />
        <Route path="/room" element={<Room />} />
        <Route path="/room-details" element={<RoomDetails />} />
        <Route path="/room-list" element={<RoomList />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services-details" element={<ServicesDetails />} />
        <Route path="/services-list" element={<ServicesList />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/team" element={<Team />} />
        <Route path="/team-details" element={<TeamDetails />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="*" element={<ErrorPage />} />
      </Route>
    </Routes>
  );
}
