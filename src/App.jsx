import React, { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  // Store images data from API
  const [userData, setUserData] = useState([])

  // Store current page number
  const [page, setPage] = useState(1)

  // Fetch data from API based on page number
  const getdata = async () => {
    try {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${page}&limit=30`
      )
      setUserData(response.data) // update state with new page data
    } catch (error) {
      console.error(error)
    }
  }

  // useEffect runs:
  // 1) once when component loads
  // 2) again whenever "page" value changes
  useEffect(() => {
    getdata()
  }, [page])

  // If no data, show message
  let printUserData = <h3 className="text-xs">No user available</h3>

  // If data exists, map through it and display images
  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => (
      <div key={idx}>
        {/* Clicking image opens the original image page */}
        <a href={elem.url} target="_blank" rel="noreferrer">
          <div className="h-40 w-40 overflow-hidden rounded">
            <img
              src={elem.download_url}
              alt={elem.author}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="font-bold text-sm mt-1">{elem.author}</h2>
        </a>
      </div>
    ))
  }

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Image gallery */}
      <div className="p-4 flex flex-wrap gap-4">
        {printUserData}
      </div>

      {/* Pagination buttons */}
      <div className="flex gap-3 p-4">
        {/* Show Prev button only if page is greater than 1 */}
      {page > 1 && (
      <button
      className="bg-amber-800 px-3 py-1 text-sm rounded active:scale-95"
      onClick={() => setPage(page - 1)}
      >
      Prev
      </button>
      )}

        {/* Go to next page */}
        <button
          className="bg-amber-800 px-3 py-1 text-sm rounded active:scale-95"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

        {/* Display current page number */}
        <span className="text-sm mt-1">Page: {page}</span>
      </div>
    </div>
  )
}

export default App
