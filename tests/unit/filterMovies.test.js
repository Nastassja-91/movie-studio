import { describe, it, expect } from 'vitest';

import {
    filterMoviesByReleaseDate,
    filterMoviesByRating
} from '../../src/utils/filterMovies';


// TEST DATA
const today = "2026-12-04";
const futureDate = "2027-06-02";

const movies = [
    {
        id: 1,
        title: "Released Movie",
        release_date: "2026-11-20",
        vote_average: 8.5
    },
    {
        id: 2,
        title: "Today's Movie",
        release_date: "2026-12-04",
        vote_average: 7.0
    },
    {
        id: 3,
        title: "Tomorrow's Movie",
        release_date: "2026-12-05",
        vote_average: 0
    },
    {
        id: 4,
        title: "Future Movie",
        release_date: "2027-06-02",
        vote_average: 0
    },
    {
        id: 5,
        title: "Distant Movie",
        release_date: "2027-09-10",
        vote_average: 0
    },
    {
        id: 6,
        title: "Unknown Movie",
        release_date: "",
        vote_average: 6.0
    }
];


// RELEASE DATE FILTERING TESTS
describe('filterMoviesByReleaseDate', () => {

    it('returns released movies for popular category', () => {

        const result = filterMoviesByReleaseDate(
            movies,
            "popular",
            today,
            futureDate
        );

        expect(result.map(movie => movie.id))
            .toEqual([1, 2]);

    });
    // NEW FALLBACK TEST
    it('returns the original movies for an unsupported movie type', () => {

        const result = filterMoviesByReleaseDate(
            movies,
            "unknown",
            today,
            futureDate
        );

        expect(result).toBe(movies);

    });

    it('returns released movies for top rated category', () => {

        const result = filterMoviesByReleaseDate(
            movies,
            "top_rated",
            today,
            futureDate
        );

        expect(result.map(movie => movie.id))
            .toEqual([1, 2]);
    });


    it('returns only upcoming movies within the date range', () => {

        const result = filterMoviesByReleaseDate(
            movies,
            "upcoming",
            today,
            futureDate
        );

        expect(result.map(movie => movie.id))
            .toEqual([3, 4]);
    });


    it('excludes movies with missing release dates', () => {

        const result = filterMoviesByReleaseDate(
            [movies[5]],
            "upcoming",
            today,
            futureDate
        );

        expect(result).toEqual([]);
    });


    it('handles an empty movie array', () => {

        const result = filterMoviesByReleaseDate(
            [],
            "popular",
            today,
            futureDate
        );

        expect(result).toEqual([]);
    });


    it('does not modify the original movie array', () => {

        const originalMovies = movies.map(
            movie => ({ ...movie })
        );

        filterMoviesByReleaseDate(
            movies,
            "upcoming",
            today,
            futureDate
        );

        expect(movies).toEqual(originalMovies);
    });

});


// RATING FILTERING TESTS
describe('filterMoviesByRating', () => {

    it('returns movies with a rating of 8 or higher', () => {

        const result = filterMoviesByRating(
            movies,
            8,
            "popular"
        );

        expect(result.map(movie => movie.id))
            .toEqual([1]);
    });


    it('includes movies equal to the minimum rating', () => {

        const result = filterMoviesByRating(
            movies,
            7,
            "top_rated"
        );

        expect(result.map(movie => movie.id))
            .toEqual([1, 2]);
    });


    it('returns all movies when minimum rating is zero', () => {

        const result = filterMoviesByRating(
            movies,
            0,
            "popular"
        );

        expect(result).toEqual(movies);
    });


    it('does not apply rating filters to upcoming movies', () => {

        const result = filterMoviesByRating(
            movies,
            8,
            "upcoming"
        );

        expect(result).toEqual(movies);
    });


    it('returns an empty array when no movies match', () => {

        const result = filterMoviesByRating(
            movies,
            10,
            "top_rated"
        );

        expect(result).toEqual([]);
    });


    it('does not modify the original movie array', () => {

        const originalMovies = movies.map(
            movie => ({ ...movie })
        );

        filterMoviesByRating(
            movies,
            8,
            "popular"
        );

        expect(movies).toEqual(originalMovies);
    });

});