// FILTER MOVIES BY RELEASE DATE
export const filterMoviesByReleaseDate = (
    movies,
    type,
    today,
    futureDate
) => {
    if (type === "upcoming") {
        return movies.filter((movie) =>
            movie.release_date &&
            movie.release_date > today &&
            movie.release_date <= futureDate
        );
    }

    if (type === "popular" || type === "top_rated") {
        return movies.filter((movie) =>
            movie.release_date &&
            movie.release_date <= today
        );
    }

    return movies;
};


// FILTER MOVIES BY RATING
export const filterMoviesByRating = (
    movies,
    minRating,
    type
) => {
    if (type === "upcoming") {
        return movies;
    }

    return movies.filter(
        (movie) => movie.vote_average >= minRating
    );
};