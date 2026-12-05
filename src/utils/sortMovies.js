import { orderBy } from "lodash";

export const sortMovies = (movies, sort) => {

    if (sort.by === "default") {
        return [...movies];
    }

    return orderBy(
        movies,
        [sort.by],
        [sort.order]
    );
};