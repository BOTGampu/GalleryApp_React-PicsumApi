import React, { useEffect, useState } from 'react'
import Card from './components/Card'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  let getData = async function () {
    let response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=40`);
    setUserData(response.data);
  }
  {
    useEffect(function () {
      getData()
    }, [index])
  }

  let printUserData = "Loading...!";
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div>

        <div key={idx} >
          <Card elem={elem} />
        </div>
      </div>
    })
  }
  {
    console.log("userData", userData)
  }

  return (
    <>
      <div
        className='bg-black overflow-auto text-white p-4 h-screen '>
        <h1 className='flex flex-wrap gap-4 p-5'>
          {printUserData}
        </h1>

        <div className='flex justify-center content-center items-center gap-6 '>
          <button style={{opacity : index == 1 ? 0.3 : 1 }} className='bg-green-600 text-black px-3 py-1 rounded cursor-pointer active:scale-95' onClick={function () {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}>Prev</button>
          <h1>Page {index}</h1>
          <button className='bg-green-600 text-black px-3 py-1 rounded cursor-pointer active:scale-95' onClick={function () {
            setIndex(index + 1)
            setUserData([])
          }}>Next</button>
        </div>
      </div>

    </>
  )
}

export default App