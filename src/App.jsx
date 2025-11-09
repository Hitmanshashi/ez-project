import React from 'react'
import Contact from './Component/Contact/Contact'
import Globalcontext from './globalcontext/Globalcontext'
import Services from './Component/Services/Services'
import Hero from './Component/hero/hero'
import Aboutteam from './Component/About_team/Aboutteam'
import Portfolio from './Component/Portfolio/Portfolio'
import AboutUs from './Component/Aboutus/AboutUs'
import Servicesfilmpro from './Component/Services_film_productions/Servicesfilmpro'
import Servicesbranding from './Component/Services_Branding/Servicesbranding'
import Serviceartcuration from './Component/Serviceartcuration/Serviceartcuration'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

// you already have this imported

// Inside <Routes>



const App = () => {
  return (
      <>
   <BrowserRouter>
      <Hero />
      <AboutUs />
      <Aboutteam />
     
      <Globalcontext>
        <Routes>
          <Route path="/" element={<Services />} />
          <Route path="/branding" element={<Servicesbranding />} />
          <Route path="/film-production" element={<Servicesfilmpro />} />
          <Route path="/art-curations" element={<Serviceartcuration />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
      </Globalcontext>
       <Contact/>
    </BrowserRouter>
      
      </>

  )
}

export default App