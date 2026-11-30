import './App.css'
import { useState, useEffect } from 'react';
import { PopupProvider } from './popupContext'
import Popup from './popup'
import PopupTrigger from './popupTrigger'

function setseed() {
  let s = localStorage.getItem("seed")
  if (s===null){
    s = Date.now()
    localStorage.setItem("seed", s)
  }
  return s
}

function graycase(numbers) {
    let g = localStorage.getItem("graycases")
    if (g === null) {
	JSON.stringify({numbers, true})
    }
}

  function App() {
    const rectangles = []
    const seed = setseed()
    const [santamovies, setsantamovies] = useState([]) 
    const [colorcases, setColorcases] = useState([])
    const [numbercases, setNumbercases] = useState([])
    useEffect(()=>{
      fetch (`https://fous-du-bus-scripts-hyla.vercel.app/get-santa-movie/?seed=${seed}`)
      .then((request)=>request.json())
      .then(({ movie, colors, numbers }) => {
	  setsantamovies(movie)
	  setColorcases(colors)
	  setNumbercases(numbers)
      })
    }, [seed])

      if (santamovies.length > 0) {
	  
    for (let i=0; i<5;i++){
      for(let j=0; j<5;j++){
          const k = i*5+j
	  
          rectangles.push(<div id={santamovies[k]} key={k} className="rectangle" style={{backgroundColor: colorcases[k]}}>
          <div className="number">{numbercases[k]}</div>
			  </div>)
      }
    }
	 
    }
      return (
	<PopupProvider>
	    <div className='main'>
	  <div className='titre'>
            <h1>Calendrier de l'Avent des Bébous</h1>
          </div>
        <div className="calendar">
           <PopupTrigger>
	   {rectangles}
	   </PopupTrigger>
	</div>
	     <Popup />
	</div>
	</PopupProvider>

    )
  }

  export default App
