
import { useEffect, useState, useMemo } from 'react';
import _ from 'lodash';

import './MovieList.css';
import MovieCard from './MovieCard';
import FilterGroup from './FilterGroup';

// FORMAT DATE
const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};


const MovieList = ({ type, title }) => {

    // STATES
    const [movies, setMovies] = useState([]);
    const [minRating, setMinRating] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    const [sort, setSort] = useState({
        by: "default",
        order: "asc"
    });


    // FETCH MOVIES
    useEffect(() => {

        const controller = new AbortController();

        const fetchMovies = async () => {

            setIsLoading(true);
            setErrorMessage("");

            try {

                const today = formatDate(new Date());

                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);

                const futureDate = new Date();
                futureDate.setDate(futureDate.getDate() + 180);


                // COMMON API PARAMETERS
                const params = new URLSearchParams({
                    api_key: import.meta.env.VITE_TMDB_API_KEY,
                    language: "en-US",
                    include_adult: "false",
                    include_video: "false",
                    page: "1"
                });


                // POPULAR MOVIES
                if (type === "popular") {
                    params.set("sort_by", "popularity.desc");
                    params.set("primary_release_date.lte", today);
                    params.set("vote_count.gte", "50");
                }


                // TOP RATED MOVIES
                else if (type === "top_rated") {
                    params.set("sort_by", "vote_average.desc");
                    params.set("primary_release_date.lte", today);
                    params.set("vote_count.gte", "500");
                }


                // UPCOMING MOVIES
                else if (type === "upcoming") {
                    params.set("sort_by", "popularity.desc");/*Most popular upcoming movies*/

                    params.set(
                        "region", "US"/*Filter by region to get upcoming movies in the US only*/
                    );
                    params.set(
                        "with_release_type", "2|3"/*limited theatrical releases*/
                    );
                    params.set(
                        "primary_release_date.gte", /*Filter by release date to get movies releasing from tomorrow onwards*/
                        formatDate(tomorrow)
                    );
                    params.set(
                        "primary_release_date.lte", /*Filter by release date to get movies releasing within the next 6 months*/
                        formatDate(futureDate)
                    );

                    params.set(
                        "release_date.gte",
                        formatDate(tomorrow)
                    );
                    params.set(
                        "release_date.lte",
                        formatDate(futureDate)
                    );
                }


                // API REQUEST
                const response = await fetch(
                    `https://api.themoviedb.org/3/discover/movie?${params.toString()}`,
                    { signal: controller.signal }
                );


                if (!response.ok) {
                    throw new Error(
                        `HTTP error! Status: ${response.status}`
                    );
                }


                const data = await response.json();

                let movieData = Array.isArray(data.results)
                    ? data.results
                    : [];
                /*validate upcoming movie dates */
                if (type === "upcoming") {
                    movieData = movieData.filter((movie) =>
                        movie.release_date && 
                        movie.release_date > today &&
                        movie.release_date <= formatDate(futureDate)
                    );
                } 
                /*validate already released movies */
                else if (type === "popular" || type === "top_rated") {
                    movieData = movieData.filter((movie) => 
                        movie.release_date &&
                        movie.release_date <= today
                    );
                }

                setMovies(movieData);

                console.log(type, movieData);

            } catch (error) {

                if (error.name !== "AbortError") {
                    console.error("Error fetching movies:", error);

                    setErrorMessage(
                        "Unable to load movies. Please try again later."
                    );

                    setMovies([]);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }

            }
        };

        fetchMovies();

        return () => controller.abort();

    }, [type]);


    // FILTER AND SORT MOVIES
    const filterMovies = useMemo(() => {

        let result = [...movies];

        // Filter by rating
        if (type !== "upcoming") {
            result = result.filter(
                (movie) => movie.vote_average >= minRating
            );
        }

        // Sort the filtered movies
        if (sort.by !== "default") {
            result = _.orderBy(
                result,
                [sort.by],
                [sort.order]
            );
        }

        return result;

    }, [movies, minRating, sort, type]);


    // HANDLE RATING FILTER
    const handleFilter = (rate) => {
        setMinRating(Number(rate));
    };


    // HANDLE SORTING
    const handleSort = (e) => {

        const { name, value } = e.target;

        setSort((prev) => ({
            ...prev,
            [name]: value
        }));
    };


    return (

        <section className="movie_list" id={type}>

            <header className="align_center movie_list_header">

                <h2 className="align_center movie_list_heading">
                    {title}
                </h2>

                <div className="align_center movie_list_fs">

                    {/* RATING FILTER */}
                    {type !== "upcoming" && (
                        <FilterGroup
                            minRating={minRating}
                            onRatingClick={handleFilter}
                            ratings={[8, 7, 6]}
                        />
                    )}


                    {/* SORT BY */}
                    <select
                        name="by"
                        onChange={handleSort}
                        value={sort.by}
                        className="movie_sorting"
                    >
                        <option value="default">Sort By</option>
                        <option value="release_date">Date</option>

                        {type !== "upcoming" && (
                            <option value="vote_average">
                                Rating
                            </option>
                        )}

                    </select>


                    {/* SORT ORDER */}
                    <select
                        name="order"
                        onChange={handleSort}
                        value={sort.order}
                        className="movie_sorting"
                        disabled={sort.by === "default"}
                    >
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>

                </div>

            </header>


            {/* LOADING MESSAGE */}
            {isLoading && (
                <p className="movie_status">
                    Loading movies...
                </p>
            )}


            {/* ERROR MESSAGE */}
            {!isLoading && errorMessage && (
                <p className="movie_error">
                    {errorMessage}
                </p>
            )}


            {/* NO RESULTS */}
            {!isLoading &&
                !errorMessage &&
                filterMovies.length === 0 && (
                    <p className="movie_status">
                        No movies match your filters.
                    </p>
                )
            }


            {/* MOVIE CARDS */}
            {!isLoading && !errorMessage && (

                <div className="movie_cards">

                    {filterMovies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                        />
                    ))}

                </div>

            )}

        </section>
    );
};

export default MovieList;
