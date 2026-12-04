# Manual Testing Results

This document records manual functional testing, debugging exercises, and business logic validation performed during Movie Studio development.

---

## Test Execution: December 3, 2026

### TC-001 — Top Rated Movie Validation

| Field | Details |
|---|---|
| Test ID | TC-001 |
| Feature | Top Rated Movies |
| Component | MovieList.jsx |
| Branch | feature/premium-ui |
| Environment | Local Development |
| Operating System | macOS Monterey 12.7.6 |
| Testing Tool | VS Code JavaScript Debugger |
| Data Source | TMDB API |
| Test Type | Manual Functional Testing |
| Result | PASS |

### Objective

Verify that the Top Rated movie data contains previously released movies with a minimum of 500 votes and that release date filtering preserves eligible movies.

### Preconditions

- Vite development server is running.
- TMDB API configuration is available.
- VS Code debugging session is active.
- MovieList component is fetching Top Rated movies.

### Test Steps

1. Start the application.
2. Launch the VS Code debugger.
3. Pause execution after receiving the API response.
4. Inspect the response object and movie array.
5. Verify the movie category.
6. Add validation expressions to the Watch panel.
7. Execute the release date filtering statement.
8. Inspect the filtered array before updating React state.

### Test Results

| Validation | Expected | Actual | Status |
|---|---|---|---|
| Movie category | top_rated | top_rated | PASS |
| API response length | 20 | 20 | PASS |
| Filtered array length for this response | 20 | 20 | PASS |
| First movie release date is not in the future | true | true | PASS |
| All returned movies have valid, non-future release dates | true | true | PASS |
| All returned movies have at least 500 votes | true | true | PASS |

### Test Evidence

![Top Rated movie validation](./screenshots/TC-001-top-rated-validation.png)

### Conclusion

All validation checks passed for the inspected API response. The release date filter preserved all 20 eligible movies, and every movie satisfied the minimum vote-count requirement.

### Limitations

This test validates a single live API response. Empty responses, invalid dates, network failures, boundary conditions, and React rendering behavior require additional testing.

Automated regression tests will be introduced in a future development phase.