
// @vitest-environment jsdom

import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach
} from 'vitest';

import { render, screen } from '@testing-library/react';

import MovieList from '../../src/components/movieList/MovieList';

import { mockMovieResponse } from '../fixtures/mockMovies';


describe('MovieList integration tests', () => {

    beforeEach(() => {
        vi.stubEnv('VITE_TMDB_API_KEY', 'test-api-key');

        vi.stubGlobal(
            'fetch',
            vi.fn().mockResolvedValue({
                ok: true,
                status: 200,
                json: async () => mockMovieResponse
            })
        );
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.unstubAllEnvs();
    });


    it('displays movies after a successful API response', async () => {

        render(
            <MovieList
                type="popular"
                title="Popular Movies"
            />
        );

        expect(
            screen.getByRole('heading', {
                name: 'Popular Movies'
            })
        ).toBeInTheDocument();

        expect(
            await screen.findByRole('heading', {
                name: 'Test Movie A'
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole('heading', {
                name: 'Test Movie B'
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole('heading', {
                name: 'Test Movie C'
            })
        ).toBeInTheDocument();

        expect(
            screen.queryByText('Loading movies...')
        ).not.toBeInTheDocument();

        expect(fetch).toHaveBeenCalledTimes(1);
    });


    it('displays an error message when the API request fails', async () => {

        // ARRANGE
        fetch.mockResolvedValueOnce({
            ok: false,
            status: 500
        });

        // ACT
        render(
            <MovieList
                type="popular"
                title="Popular Movies"
            />
        );

        // ASSERT
        expect(
            await screen.findByText(
                'Unable to load movies. Please try again later.'
            )
        ).toBeInTheDocument();

        expect(
            screen.queryByText('Loading movies...')
        ).not.toBeInTheDocument();

        expect(
            screen.queryAllByRole('heading', { level: 3 })
        ).toHaveLength(0);

        expect(fetch).toHaveBeenCalledTimes(1);
    });


    it('displays an error message when the network is failing', async () => {

        // ARRANGE
        fetch.mockRejectedValueOnce(new Error("Network failure"));

        // ACT
        render(
            <MovieList
                type="popular"
                title="Popular Movies"
            />
        );

        // ASSERT
        expect(
        	await screen.findByText(
        		'Unable to load movies. Please try again later.'
    		)
	    ).toBeInTheDocument();


        expect(
            screen.queryByText('Loading movies...')
        ).not.toBeInTheDocument();

        expect(
            screen.queryAllByRole('heading', { level: 3 })
        ).toHaveLength(0);

        expect(fetch).toHaveBeenCalledTimes(1);
    });


});