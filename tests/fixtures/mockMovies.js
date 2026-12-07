
export const mockMovies = [
    {
        id: 101,
        title: "Test Movie A",
        original_title: "Test Movie A",
        poster_path: "/test-a.jpg",
        release_date: "2024-06-15",
        vote_average: 8.5,
        vote_count: 1200,
        popularity: 95,
        overview: "An exciting adventure through a mysterious world."
    },
    {
        id: 102,
        title: "Test Movie B",
        original_title: "Test Movie B",
        poster_path: null,
        release_date: "2023-03-10",
        vote_average: 6.4,
        vote_count: 800,
        popularity: 70,
        overview: "A mysterious journey filled with unexpected discoveries."
    },
    {
        id: 103,
        title: "Test Movie C",
        original_title: "Test Movie C",
        poster_path: "/test-c.jpg",
        release_date: "2025-09-20",
        vote_average: 7.2,
        vote_count: 950,
        popularity: 85,
        overview: "A fascinating story about friendship and courage."
    }
];

export const mockMovieResponse = {
    page: 1,
    results: mockMovies,
    total_pages: 1,
    total_results: mockMovies.length
};
