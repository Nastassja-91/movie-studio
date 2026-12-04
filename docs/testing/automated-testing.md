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
