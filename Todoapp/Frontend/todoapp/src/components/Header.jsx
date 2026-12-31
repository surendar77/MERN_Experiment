import { Link } from "react-router-dom"

function Header(){

    return(
        <>
         <h1>My first webpage</h1>
         <Link to="/">Home</Link>
          <Link to="/about">About</Link> 
         <Link to="/contact">Contact</Link>
        </>
    )
}

export default Header