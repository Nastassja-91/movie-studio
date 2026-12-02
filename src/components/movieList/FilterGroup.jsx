const FilterGroup = ({ minRating, onRatingClick, ratings }) => {
    return (
        <select
            className="movie_sorting"
            value={minRating}
            onChange={(e) => onRatingClick(Number(e.target.value))}
        >
            <option value={0}>All Ratings</option>

            {ratings.map((rate) => (
                <option key={rate} value={rate}>
                    {rate}+ Stars
                </option>
            ))}
        </select>
    );
};

export default FilterGroup;