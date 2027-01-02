import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/about"
import Contact from "./pages/Contact"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
function App_exp()
{
  const data={
      id:101,
      name:"surendar",
      address:"xyz road"
  };
  const users=["a","b","c","d"];

  return(
    <>
    <Header/>
        <Routes>
           <Route path="/" element={<Home names={users}/>}></Route>
           <Route path="/about" element={<About name="KCS" salary={15000}/>}></Route>
           <Route path="/contact" element={<Contact data_det={data}></Contact>}></Route>
        </Routes>
      <Footer/>
  </>
)
}
export default App_exp