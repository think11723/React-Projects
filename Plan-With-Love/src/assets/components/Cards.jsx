import React, { useState } from "react";
import data from "../data";
import Card from "./Card";

export default function Cards() {
//   console.log(data);
  const [tours, setTours] = useState(data);
  function handleinterestbtn(id) {
    let filteredArray = tours.filter((tour) => {
      return tour.id !== id;
    });
    // console.log("filtered array: ",filteredArray);
    setTours(filteredArray);
  }
  
  function refreshHandler(){
    setTours(data);
  }
   if(tours.length===0){
    // console.log(tours);
     return (
        <div className="flex justify-center items-center flex-col mt-8 gap-3">
            <h1 className="font-bold ">No More Places</h1>
            <button onClick={refreshHandler} className="border-[1px] bg-red-300 text-2xl p-1 text-amber-50 font-medium rounded-2xl">Refresh</button>
        </div>
     )
   }
  return (
    <div className="flex flex-wrap gap-7 mt-3 justify-center-safe ">
      {tours.map((tour) => {
        return <Card key={tour.id} tour={tour} handleinterestbtn={handleinterestbtn} />;
      })}
    </div>
  );
}
