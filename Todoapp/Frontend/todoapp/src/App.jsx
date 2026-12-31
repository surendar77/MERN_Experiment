import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/about"
import Contact from "./pages/Contact"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
function App_exp()
{
  return(
    <>
    <Header/>
        <Routes>
           <Route path="/" element={<Home/>}></Route>
           <Route path="/about" element={<About/>}></Route>
           <Route path="/contact" element={<Contact></Contact>}></Route>
        </Routes>
      <Footer/>
  </>
)
}

export default App_exp