import Navbar from "./Navbar";

const Home = ({ isLoggedIn, setisLoggedIn }) => {
  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} setisLoggedIn={setisLoggedIn} />
    </>
  );
};

export default Home;
