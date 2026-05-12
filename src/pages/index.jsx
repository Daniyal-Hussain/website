import PageTemplate from '../components/PageTemplate';

const createPage = (title) => () => <PageTemplate title={title} subtitle="Premium React + Vite + Bootstrap experience." />;

export const HomeOne = () => <PageTemplate title="Luxury Hotel – Home One" subtitle="Book your dream luxurious stay with Lucxorio." />;
export const HomeTwo = () => <PageTemplate title="Luxury Resort – Home Two" subtitle="A nature-inspired premium resort homepage." />;
export const HomeThree = () => <PageTemplate title="Modern Villa – Home Three" subtitle="Contemporary villa layout with elegant UI." />;

export const About = createPage('About Us');
export const Blog = createPage('Blog');
export const BlogDetails = createPage('Blog Details');
export const BlogStandard = createPage('Blog Standard');
export const Booking = createPage('Booking');
export const ComingSoon = createPage('Coming Soon');
export const Contact = createPage('Contact');
export const ErrorPage = createPage('Error');
export const Facilities = createPage('Facilities');
export const Faq = createPage('FAQ');
export const ForgetPassword = createPage('Forget Password');
export const Gallery = createPage('Gallery');
export const Login = createPage('Login');
export const Offer = createPage('Offer');
export const OfferDetails = createPage('Offer Details');
export const Pricing = createPage('Pricing');
export const Restaurant = createPage('Restaurant');
export const Room = createPage('Room');
export const RoomDetails = createPage('Room Details');
export const RoomList = createPage('Room List');
export const Services = createPage('Services');
export const ServicesDetails = createPage('Services Details');
export const ServicesList = createPage('Services List');
export const SignUp = createPage('Sign Up');
export const Team = createPage('Team');
export const TeamDetails = createPage('Team Details');
export const Testimonials = createPage('Testimonials');
