
import Banner from './Banner';
import Nav from './../root/Nav';
import About from './About';

const Home = () => {
  return (
    <div className="font-mukta text-me-text bg-me-secondary">
      <Nav></Nav>
      <Banner></Banner>
      <About></About>
    </div>
  );
};

export default Home;