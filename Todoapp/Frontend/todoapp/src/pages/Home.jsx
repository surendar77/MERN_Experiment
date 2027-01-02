function Home({names}){
   //javascript code
    const name="surendar";
    const designation="Technical trainer";
    console.log(names);
    function display(){
       alert("welcome home")
    }
    function handleChange(event){
       console.log(event.target.value)
    }
    return(
      //html code
      <>
       <h1>Home page</h1>
       <p>Welcome {name}, {designation}</p>
       <input type="text"  onChange={handleChange} placeholder="Enter name"/>
       <button onClick={display}>Click</button>
       <ul>
           {
            names.map((user,index)=>(
               <li key={index}>{user}</li>
            ))
           }
       </ul>
      </>

    )
}

export default Home