import React from 'react'
// import "..App"

const GenreFilter = ({genres}) => {
    const handleclick=(e)=>{
       console.log(`Filtering by ${e.target.innerText}`)
    }
  return (
    <div>
        <div className='genre-container'>
        <h2 className='header2'>Filter by Genre</h2>
        {genres.map((genre,index)=>(
            <button onClick={handleclick} key={index}>{genre}</button>
        ))}
        </div>
    </div>
  )
}

export default GenreFilter