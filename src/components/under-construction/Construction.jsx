import { HardHat, Map } from "lucide-react"
import { Link } from "react-router-dom"

export default function Construction({ NAVBAR_HEIGHT }) {
  return (
    <main style={{minHeight: `calc(100vh - ${NAVBAR_HEIGHT})`}} className="min-h-screen bg-gradient-to-b from-white to-orange-100 flex flex-col items-center justify-center p-4 pb-32">
      <article className="max-w-3xl w-full bg-white rounded-xl shadow-xl overflow-hidden">
        <header className="bg-orange-500 p-6 text-white flex items-center justify-center gap-3">
          <HardHat className="h-8 w-8" />
          <h1 className="text-2xl md:text-3xl font-bold text-center">Site Under Construction</h1>
          <HardHat className="h-8 w-8" />
        </header>

        <section className="p-6 md:p-8">
          <figure className="relative h-16 w-full max-w-md flex items-center justify-center my-2 mx-auto">
            <figcaption className="sr-only">Construction progress</figcaption>
            <div className="w-full h-4 bg-orange-200 rounded-full overflow-hidden">
              <div className="w-1/3 h-full bg-orange-500 rounded-full animate-pulse"></div>
            </div>
          </figure>

          <section className="text-center space-y-4 mt-6">
            <h2 className="text-lg text-gray-700">We're busy building something awesome for you!</h2>
            <p className="text-gray-600">
              Our website is currently under construction, but our{" "}
              <span className="font-bold text-orange-600">map</span> is ready to explore!
            </p>
          </section>

          <nav className="relative mt-6 flex justify-center">
            {/* <div className="absolute -inset-1 bg-orange-300 rounded-lg blur opacity-75 animate-pulse"></div> */}
            <Link to="/list" className="relative">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg flex items-center gap-2 text-lg font-medium transition-colors">
                <Map className="h-5 w-5" aria-hidden="true" />
                <span>Explore Our Map</span>
              </button>
            </Link>
          </nav>

          <footer className="mt-8 pt-6 border-t border-orange-200 w-full text-center text-gray-500">
            <p>Check back soon for our full website launch!</p>
          </footer>
        </section>
      </article>

      <aside
        className="fixed bottom-0 left-0 w-full h-16 bg-orange-400 items-center justify-around overflow-hidden hidden lg:flex"
        aria-hidden="true"
      >
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className="w-16 h-16 bg-orange-300 transform rotate-45 -mb-8"
            style={{ marginLeft: `${i * 5}px` }}
          ></span>
        ))}
      </aside>
    </main>
  )
}