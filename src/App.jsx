import { useEffect, useState } from 'react'


function App() {

  const [index, setIndex] = useState(1)
  const [userData, setUserData] = useState([])

  const getData = async () => {
    const response = await fetch(`https://picsum.photos/v2/list?page=${index}&limit=12`)
    const data = await response.json()
    setUserData(data)
  }

  useEffect(() => {
    getData()
  }, [index])



  let printUserData = <h3 className='text-gray-300 font-semibold text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading....</h3>

  if (userData.length > 0) {
    printUserData = userData.map((e, idx) => {

      return <div key={idx}>
        <a href={e.url} target='_blank'>
          <div className='h-50 w-50 overflow-hidden bg-white rounded-xl '>
            <img className='h-full w-full object-cover' src={e.download_url} alt='' />
          </div>
          <h2 className='font-bold text-lg'>{e.author}</h2>
        </a>
      </div>
    })
  }

  return (
    <>
      <div className='bg-black h-screen overflow-auto pl-9 pt-5 text-white'>

        <div className='flex h-[85%] flex-wrap gap-4 p-2'>
          {printUserData}
        </div>

        <div className='flex justify-center items-center p-4 gap-6'>

          <button
            style={{ opacity: index === 1 ? 0.5 : 1 }}
            className='cursor-poiner active:scale-95 bg-amber-500 px-4 py-2 text-black rounded font-semibold'
            onClick={() => {
              if (index > 1) {
                setIndex(index - 1)
                setUserData([])
              }
            }}
          >Prev</button>
          <h4>Page {index}</h4>
          <button className='cursor-poiner active:scale-95 bg-amber-500 px-4 py-2 text-black rounded font-semibold'
            onClick={() => {
              setIndex(index + 1)
              setUserData([])
            }}
          >Next</button>

        </div>

      </div>
    </>
  )
}

export default App
