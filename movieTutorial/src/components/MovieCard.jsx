import React from 'react'
import "../css/MovieCard.css"

function MovieCard({ movie }) {

  function onFavoriteClick() {

    function onFavoriteClick() {
      alert("clicked")
    }


  }
  return (
    <div className='movie-card'>
      <div className='movie-poster'>
        <img src="{`'https://api.themoviedb.org/3/movie/11'${movie.poster_path}`}" alt={"movie.title"} />
        <div className='movie-overlay'></div>
        <button className='favorite-btn' onClick={onFavoriteClick}>
          🤍
        </button>
      </div>

      <div className='movie-info'>
        <h3>{movie.title}</h3>
        <p>{movie.raleas_date?.split("-")[0]}</p>
      </div>
    </div>
  )
}

export default MovieCard