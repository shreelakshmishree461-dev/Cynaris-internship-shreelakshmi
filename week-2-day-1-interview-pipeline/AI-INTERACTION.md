# AI Interaction Log — Week 2 Day 1

## Interaction 1 — API Validation Review

**Prompt:** Review the applicant pipeline update API for validation and edge cases.

**Review findings:**
- Applicant ID must not be empty.
- Pipeline stage must match one of the six allowed stages.
- Applicant must exist before updating.
- Invalid stages must be rejected.

**Changes made:**
Added validation for applicant ID, allowed stages, and applicant existence.

## Interaction 2 — Dashboard Query Review

**Prompt:** Review the dashboard query that counts applicants by pipeline stage for today.

**Review findings:**
- Counts should be grouped by pipeline stage.
- Only applicants created today should be included.
- Aggregate SQL should be compatible with the Frappe database API.

**Changes made:**
Used a parameterized SQL query with GROUP BY and COUNT to calculate today's stage totals.

## Testing
- Tested valid stage update.
- Tested invalid stage rejection.
- Tested dashboard count API.
- Verified the API response in the browser.
