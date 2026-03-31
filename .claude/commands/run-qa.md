# Run QA Cycle

Execute a comprehensive QA cycle using Playwright browser testing against the running dev server.

## Input Required
- **Scope**: List of pages/features/flows to test
- **Dev server URL**: Default `http://localhost:3000`
- **Phase/Sprint**: For report naming

## QA Protocol

### Step 1: Navigate to each page and verify
For each page in scope:
1. Navigate to the page
2. Check for console errors
3. Verify layout renders correctly (no overflow, no missing elements)
4. Verify data loads (no infinite loading spinners)
5. Verify responsive behavior (desktop + mobile viewport)
6. Test interactive elements (buttons, forms, navigation)

### Step 2: Test critical flows
For each user flow:
1. Start from entry point
2. Execute each step
3. Verify expected outcomes
4. Check for edge cases (empty state, error state, loading state)

### Step 3: Generate QA Report

Save to `docs/qa-reports/{phase}-{date}.md`:

```markdown
# QA Report — {Phase} ({Date})

## Environment
- URL: {dev server URL}
- Browser: Chromium (Playwright)
- Viewport: 1280x720 (desktop), 375x667 (mobile)

## Results Summary
- Total tests: {N}
- Passed: {N} ✅
- Failed: {N} ❌
- Warnings: {N} ⚠️

## Detailed Results

### Page: {page name}
| Test | Status | Notes |
|------|--------|-------|
| Page loads | ✅ | |
| Data displays | ✅ | |
| No console errors | ❌ | Error: {description} |

### Flow: {flow name}
| Step | Status | Notes |
|------|--------|-------|
| Step 1 | ✅ | |
| Step 2 | ❌ | {Bug description} |

## Bugs Found

### BUG-001: {Title}
- **Severity**: CRITICAL / HIGH / MEDIUM / LOW
- **Page**: {page}
- **Steps to reproduce**: {steps}
- **Expected**: {expected}
- **Actual**: {actual}
- **Fix owner**: Backend / Frontend / AI / DevOps
- **File**: {suspected file path}

## Screenshots
{Include screenshots of failures}
```

### Step 4: Report to orchestrator
- List all CRITICAL and HIGH bugs that block phase completion
- List MEDIUM/LOW as warnings for tracking
- Recommend fix owners based on file paths

## Re-test Protocol
After fixes are applied:
1. Test ONLY the fixed items (targeted re-test)
2. Save to `docs/qa-reports/retest-{phase}-{date}.md`
3. Confirm each fix resolves the original bug
4. Check for regressions in adjacent functionality

## Phase Completion Criteria
- 0 CRITICAL bugs
- 0 HIGH bugs
- All re-tests passing
- MEDIUM bugs tracked for next phase
