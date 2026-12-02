
import React from 'react';

import './MovieCard.css';
import Star from '../../assets/bluestar.png';
import NoPoster from '../../assets/poster-not-available.svg';

const MovieCard = ({ movie }) => {
    return (
        <a
            href={`https://www.themoviedb.org/movie/${movie.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="movie_card"
        >
            <img
                src={
                    movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : NoPoster
                }
                alt={movie.original_title}
                className="movie_poster"
                onError={(e) => {
                    if (!e.currentTarget.src.endsWith(NoPoster)) {
                        e.currentTarget.src = NoPoster;
                    }
                }}
            />

            <div className="movie_details">
                <h3 className="movie_details_heading">
                    {movie.original_title}
                </h3>

                <div className="align_center movie_date_rate">
                    <p>{movie.release_date}</p>

                    <p>
                        {movie.vote_average.toString().slice(0, 3)}{" "}
                        <img
                            src={Star}
                            alt="rating icon"
                            className="card_emoji"
                        />
                    </p>
                </div>

                <p className="movie_description">
                    {movie.overview.slice(0, 100) + '...'}
                </p>
            </div>
        </a>
    );
};

export default MovieCard;
