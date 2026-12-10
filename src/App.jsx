import React from 'react';

import './App.css';
import Navbar from './components/Navbar/Navbar';
import MovieList from './components/movieList/MovieList';
import BackToTop from './components/BackToTop/BackToTop';

const App = () => {
  return (
    <div className="app">
      <Navbar />

      <MovieList type="popular" title="Popular" />
      <MovieList type="top_rated" title="Top Rated" />
      <MovieList type="upcoming" title="Upcoming" />
      
      <BackToTop />
    </div>
  )
}

export default App