import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const App = () => {
  const [userData, setUserData] = useState([])

  const getdata = async () => {
    const response = await axios.get(
      'https://picsum.photos/v2/list?page=2&limit=30'
    )
    setUserData(response.data)
    // console.log(response.data)
  }

  useEffect(function(){
    getdata()
  },[])

  let printUserData = <h3 className='text-xs'>No user available</h3>
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
  return (
    <div key={idx}>
      <a href={elem.url} target="_blank" rel="noreferrer">
        <div className="h-40 w-40 overflow-hidden rounded">
          <img
            src={elem.download_url}
            alt={elem.author}
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="font-bold text-xl">
          {elem.author}
        </h2>
      </a>
    </div>
  )
})


  }

  return (
    <div className="bg-black h-screen text-white">
      {/* <button
        onClick={getdata}
        className="bg-green-600 active:scale-95 overflow-auto text-white p-2 rounded m-4"
      >
        Get data
      </button> */}

      <div className="p-4 flex flex-wrap gap-4 ">
        {printUserData}
      </div>
    </div>
  )
}

export default App
