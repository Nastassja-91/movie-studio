## UT-001: Date Formatting Utility

### Test Information

- Date: December 4, 2026
- Framework: Vitest
- Test type: Unit testing
- Status: Passed
- Source file: src/utils/formatDate.js
- Test file: tests/unit/formatDate.test.js

### Objective

Verify that the reusable formatDate utility correctly
converts JavaScript Date objects into YYYY-MM-DD strings.

### Test Results

| Test ID | Description | Status |
| --- | --- | --- |
| UT-001-01 | Standard date formatting | PASS |
| UT-001-02 | Leading zeros for month and day | PASS |
| UT-001-03 | Last day of the year | PASS |
| UT-001-04 | Leap year date handling | PASS |

### Execution Summary

- Test files: 1 passed
- Total tests: 4
- Passed: 4
- Failed: 0
- Pass rate: 100%
- Test execution time: 8 ms
- Total run duration: 371 ms

### Additional Verification

- ESLint: Passed
- Production build: Passed
- Build duration: 2.31 seconds

### Test Evidence

![Unit testing results](screenshots/UT-001-format-date-validation.png)

### Conclusion

All date formatting unit tests passed successfully.
The formatDate utility was extracted from MovieList.jsx
to improve reusability, maintainability, and testability.

Movie filtering and API integration tests remain pending.


---

## UT-002: Movie Filtering Utilities

### Objective

Verify that movie filtering utilities correctly validate
release dates and minimum rating requirements.

### Source Files

- `src/utils/filterMovies.js`
- `src/components/movieList/MovieList.jsx`

### Test File

`tests/unit/filterMovies.test.js`

### Test Environment

- Node.js: v22.23.5
- Vitest: v5.1.2
- Vite: v8.3.8
- Operating System: macOS
- Test Date: December 4, 2026

### Test Coverage

- Released movie validation
- Upcoming movie validation
- Release date boundaries
- Missing release dates
- Minimum rating filtering
- Upcoming movie rating filter exclusion

### Test Results

| Test Suite | Tests | Passed | Failed |
| --- | ---: | ---: | ---: |
| Date Formatting | 4 | 4 | 0 |
| Movie Filtering | 12 | 12 | 0 |
| Total | 16 | 16 | 0 |

### Additional Verification

| Verification | Result |
| --- | --- |
| Unit Tests | Passed |
| ESLint | Passed |
| Production Build | Passed |
| Development Server | Passed |
| Manual Regression Testing | Passed |

### Test Evidence

![UT-002 Movie Filtering Validation](screenshots/UT-002-movie-filtering-validation.png)

### Conclusion

Movie filtering utilities were successfully integrated
into the MovieList component.

All 16 unit tests passed. No regressions were observed
during the completed manual verification checks.

**Status: PASSED**
