import { useState, useEffect } from "react"
import { ArrowDown } from "lucide-react"

export default function Quote() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="w-screen bg-white py-16 px-4 sm:px-6 md:py-20">
      <div className="max-w-5xl mx-auto">
        <div
          className={`transition-all duration-700 transform ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-wrap justify-center items-baseline gap-x-3 mb-6">
              <p className="text-lg sm:text-xl font-light text-stone-600">You already know where the</p>
              <p className="text-2xl sm:text-3xl font-bold text-stone-800">NIKE</p>
              <p className="text-lg sm:text-xl font-light text-stone-600">store is</p>
            </div>

            <div className="relative mb-12">
              <p className="text-xl sm:text-2xl font-medium text-stone-800">
                let us show you{" "}
                <span className="relative inline-block">
                  <span className="text-orange-500 font-bold">something new</span>
                  <span
                    className="absolute -bottom-2 left-0 w-full h-1 bg-orange-500 transform origin-left scale-x-0 transition-transform duration-500 ease-out"
                    style={{
                      animation: isVisible ? "scaleX 1.5s forwards 0.5s" : "none",
                      "@keyframes scaleX": {
                        "0%": { transform: "scaleX(0)" },
                        "100%": { transform: "scaleX(1)" },
                      },
                    }}
                  ></span>
                </span>
              </p>
            </div>

            <div className="flex justify-center mt-2 group cursor-pointer">
              <div className="relative">
                <div className="absolute -inset-3 bg-orange-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <ArrowDown className="h-8 w-8 text-orange-500 relative z-10 transition-transform duration-300 group-hover:translate-y-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}