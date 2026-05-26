import React, { useState } from 'react'

export default function Card({tour,handleinterestbtn}) {
    // console.log(tour);
    const [readmore,setreadmore] = useState(false);
    const [description,setdescription] = useState(tour.info.substring(0,200));
    // let description = tour.info.substring(0,200);
    function readmorehandler(){
        //  console.log(description);
         setreadmore(!readmore);
         if(description.length>200){
            setdescription(tour.info.substring(0,200))
        }
        else {
                setdescription(tour.info)
            }
            // console.log(description);
    }
  return (
    <div className='w-75  rounded-xl flex flex-col justify-between shadow-xl' >
        <img className='w-full  p-2 rounded-sm object-cover' src={tour.image} alt="" />
        <h3 className='text-emerald-600 font-bold text-2xl text-start mt-1'>₹ {tour.price} </h3>
        <h2 className='font-bold text-xl'>{tour.name}</h2>
        <div className='p-2'>{description } 
             <span className="text-blue-600 cursor-pointer font-medium" onClick={readmorehandler}>{readmore?' show less':' read more'}....</span>
             
             </div>
       
        <button className='border-[1px] p-2 bg-red-500 mb-2 mx-8 rounded-md text-amber-50 hover:bg-black hover:p-2  font-bold  transition-all ease-in' onClick={()=>{handleinterestbtn(tour.id)}}>Not interested</button>
    </div>
  )
}
