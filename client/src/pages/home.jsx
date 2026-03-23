import NavBar from "../components/Navbar";
import TripForm from "../components/TripForm";
import heroImage from "../assets/hero-travel.jpg";

const Home = () => {
  return (
    <div className="flex flex-col bg-background text-foreground">
      {/* Navbar */}
      <NavBar />

      {/* Hero Section */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden">
        {/* Background image with gradient overlay */}
        <img
          src={heroImage}
          alt="Tropical paradise destination"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-white/90" />
        {/* Hero content */}
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
            Your Journey Begins Here
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium drop-shadow-md">
            Create unforgettable memories with perfectly planned itineraries
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="relative -mt-30 md:-mt-20 px-4 pb-16">
        <div className="max-w-3xl mx-auto rounded-2xl p-6 bg-background/90 backdrop-blur-lg shadow-lg">
          <TripForm />
        </div>
      </section>
    </div>
  );
};

export default Home;
