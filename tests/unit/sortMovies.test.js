import { describe, it, expect } from "vitest";
import { sortMovies } from "../../src/utils/sortMovies";


// MOCK MOVIE DATA
const movies = [
    {
        id: 1,
        title: "Movie A",
        vote_average: 7.5,
        release_date: "2026-03-15"
    },
    {
        id: 2,
        title: "Movie B",
        vote_average: 9.1,
        release_date: "2026-01-10"
    },
    {
        id: 3,
        title: "Movie C",
        vote_average: 8.3,
        release_date: "2026-06-20"
    },
    {
        id: 4,
        title: "Movie D",
        vote_average: 6.8,
        release_date: "2026-02-05"
    }
];


describe("sortMovies", () => {

    // TEST 1: DEFAULT ORDER
    it("preserves the original order by default", () => {

        const result = sortMovies(movies, {
            by: "default",
            order: "asc"
        });

        expect(result).toEqual(movies);
        expect(result).not.toBe(movies);
    });


    // TEST 2: RATING ASCENDING
    it("sorts movies by rating in ascending order", () => {

        const result = sortMovies(movies, {
            by: "vote_average",
            order: "asc"
        });

        expect(result.map(movie => movie.id))
            .toEqual([4, 1, 3, 2]);
    });


    // TEST 3: RATING DESCENDING
    it("sorts movies by rating in descending order", () => {

        const result = sortMovies(movies, {
            by: "vote_average",
            order: "desc"
        });

        expect(result.map(movie => movie.id))
            .toEqual([2, 3, 1, 4]);
    });


    // TEST 4: DATE ASCENDING
    it("sorts movies by release date in ascending order", () => {

        const result = sortMovies(movies, {
            by: "release_date",
            order: "asc"
        });

        expect(result.map(movie => movie.id))
            .toEqual([2, 4, 1, 3]);
    });


    // TEST 5: DATE DESCENDING
    it("sorts movies by release date in descending order", () => {

        const result = sortMovies(movies, {
            by: "release_date",
            order: "desc"
        });

        expect(result.map(movie => movie.id))
            .toEqual([3, 1, 4, 2]);
    });


    // TEST 6: EMPTY ARRAY
    it("handles an empty movie array", () => {

        const result = sortMovies([], {
            by: "vote_average",
            order: "desc"
        });

        expect(result).toEqual([]);
    });


    // TEST 7: SINGLE MOVIE
    it("handles an array containing one movie", () => {

        const result = sortMovies([movies[0]], {
            by: "vote_average",
            order: "asc"
        });

        expect(result).toEqual([movies[0]]);
    });


    // TEST 8: IMMUTABILITY
    it("does not mutate the original movie array", () => {

        const input = movies.map(movie => ({ ...movie }));
        const original = movies.map(movie => ({ ...movie }));

        const result = sortMovies(input, {
            by: "vote_average",
            order: "desc"
        });

        expect(input).toEqual(original);
        expect(result).not.toBe(input);
    });


    // TEST 9: EQUAL RATINGS
    it("preserves relative order for equal ratings", () => {

        const equalRatingMovies = [
            { id: 1, vote_average: 8 },
            { id: 2, vote_average: 8 },
            { id: 3, vote_average: 9 }
        ];

        const result = sortMovies(equalRatingMovies, {
            by: "vote_average",
            order: "desc"
        });

        expect(result.map(movie => movie.id))
            .toEqual([3, 1, 2]);
    });

});