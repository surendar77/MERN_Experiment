function Contact({data_det}){
    return(
      <>
       <h1>Contact page</h1>
        {/* <p>{props.data_det.name},{props.data_det.address}</p> */}
       {/* <p>{props.data_det}</p> */}
        <p>{data_det.name}</p>

      </> 

    )
}

export default Contact