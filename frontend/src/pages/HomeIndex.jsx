import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/loader";
import FavBtn from "../components/FavBtn";

function Home() {
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const fetchHomes = async () => {
      document.title = "Homes | SmartStay";
      try {
        const response = await axios.get(
          "https://smartstay-8bre.onrender.com/",
          {
            withCredentials: true,
          },
        );

        setHomes(response.data.homes || []);
        setIsLoggedIn(!!response.data.isLoggedIn);
      } catch (error) {
        console.error("Error fetching homes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomes();
  }, []);

  return (
    <>
      <Navbar />

      <main className="mx-auto min-h-screen max-w-6xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28">
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-linear-to-br from-rose-50 via-white to-orange-50 px-4 py-8 text-center shadow-sm sm:mb-10 sm:px-10 sm:py-14">
          <img
            src="https://static.wixstatic.com/media/5e8642_b4acc99ba71847b5a1e31dc2cd19277e~mv2.png/v1/fill/w_980,h_551,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/5e8642_b4acc99ba71847b5a1e31dc2cd19277e~mv2.png"
            alt=""
            // aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-100"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/55 via-white/30 to-orange-50/45" />
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-rose-100/70 blur-3xl" />
          <div className="relative">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a5f]">
              Stay somewhere special
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl md:text-5xl">
              Find your next stay with{" "}
              <span className="bg-linear-to-r from-[#ff5a5f] to-[#ff8a8f] bg-clip-text text-transparent">
                SmartStay
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
              Explore welcoming homes and find the perfect place for your next
              getaway.
            </p>
          </div>
        </section>

        {loading ? (
          <Loader />
        ) : homes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-14 text-center">
            <h2 className="text-xl font-bold text-gray-800">
              No homes available yet
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Please check back soon for new stays.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 flex flex-col items-start gap-3 px-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Explore stays
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Handpicked places for your next trip
                </p>
              </div>
              {/* <span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-[#e84950]">
                {homes.length} {homes.length === 1 ? "home" : "homes"}
              </span> */}
            </div>
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {homes.map((home) => (
                <li
                  key={home._id}
                  className="group overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={home.houseImg}
                      alt={home.houseName}
                      className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute bottom-3 left-3 backdrop-blur-sm px-3 rounded-full shadow-md">
                      <span className="text-xl font-bold text-[#ff5a5f]">
                        ₹{home.housePrice}
                      </span>
                      <span className="text-xs text-gray-200"> / night</span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <FavBtn homeId={home._id} />
                    </div>
                  </div>

                  <div className="p-5">
                    <h2 className="text-xl font-bold text-gray-800 truncate group-hover:text-[#ff5a5f] transition-colors">
                      {home.houseName}
                    </h2>

                    <p className="flex items-center mt-2 text-sm text-gray-500 truncate">
                      <i className="fas fa-map-marker-alt text-[#ff5a5f]"></i>
                      <span>{home.houseAddr}</span>
                    </p>

                    <div className="flex items-center justify-between gap-3 my-2">
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wide">
                          Rating
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-sm font-bold text-gray-800">
                            ⭐ {home.rating}
                          </span>

                          <span className="text-xs text-gray-400">/ 5</span>
                        </div>
                      </div>

                      <Link
                        to={`/homes/${home._id}`}
                        className="shrink-0 bg-[#ff5a5f] hover:bg-[#ff4b51] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Home;
