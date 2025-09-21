import { Route, Routes } from "react-router-dom"
import Map from "./components/map/Map"
import { Navbar } from "./components/navbar/Navbar"
import ListPage from "./components/list/ListPage"
import NotFound from "./components/not-found/NotFound"
import FeedbackWidget from "./components/feedback/FeedbackWidget"
import Construction from "./components/under-construction/Construction"
import { useEffect, useState } from "react"


function App() {
  const NAVBAR_HEIGHT = "157px"

  // you could aslo solve this and maybe better
  // by wrapping both in divs or current ones
  // and using lg hidden classes instead
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const onChange = () => setIsMobile(mq.matches)

    mq.addEventListener('change', onChange)
    onChange()

    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      {/* <header> */}
      <div className="h-20 ">
        <Navbar />
      </div>
      {/* </header> */}
      <main>
        <Routes>
          <Route path="/" element={<Construction NAVBAR_HEIGHT={NAVBAR_HEIGHT} />} />
          <Route path="/*" element={<NotFound NAVBAR_HEIGHT={NAVBAR_HEIGHT} />} />
          <Route path="/list" element={<ListPage isMobile={isMobile} />} />
          <Route path="/map" element={<Map NAVBAR_HEIGHT={NAVBAR_HEIGHT} zoom={isMobile ? 8 : 9} />} />
        </Routes>
      </main>
      <FeedbackWidget />
    </>
  )
}

export default App
