# Week 2 Day 1 — Interview Status Tracking

## Project
Frappe HR — Interview Pipeline Management

## Features
- Added Pipeline Stage Select field to Job Applicant.
- Added Pipeline Stage Select field to Interview.
- Configured six stages: Screening, Technical Round 1, Technical Round 2, HR Round, Offered, Rejected.
- Set Screening as the default pipeline stage.
- Added API to update and validate applicant pipeline stages.
- Added colored pipeline-stage indicators in the Job Applicant list.
- Added CSS styling for pipeline-stage indicators.
- Added an API to count applicants by pipeline stage created today.
- Included both custom fields in the Custom Field fixture.

## API Methods
- `interview_pipeline.api.applicant.update_pipeline_stage`
- `interview_pipeline.api.applicant.get_pipeline_stage_counts`

## Validation and Testing
- Checked required applicant ID.
- Checked valid pipeline stages.
- Checked applicant existence.
- Tested successful stage updates.
- Tested invalid stage rejection.
- Verified dashboard count API returns all six stages.
- Verified Interview custom field metadata and options.
- Created and saved Interview `HR-INT-2026-0001`.
- Verified its saved Pipeline Stage value is `Screening`.

## List View
Job Applicant pipeline-stage indicators use Frappe's native JavaScript `get_indicator` API and custom CSS.

## Technology
Python, Frappe Framework, JavaScript, MariaDB, CSS.

## Setup
Install the `interview_pipeline` app on a Frappe site and run:

`bench build --app interview_pipeline`

## Outstanding Requirement
The assignment specifically mentions a Jinja template override for the Job Applicant list. The current implementation uses Frappe's native JavaScript list indicator API and CSS instead. The explicit Jinja template override remains outstanding.

## Status
Backend APIs, custom fields, applicant list indicators, CSS styling, and database verification are implemented and tested. The Jinja template override remains outstanding.
