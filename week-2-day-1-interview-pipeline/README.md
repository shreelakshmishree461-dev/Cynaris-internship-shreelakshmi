# Week 2 Day 1 — Interview Status Tracking

## Project
Frappe HR — Interview Pipeline Management

## Features
- Added Pipeline Stage field to Job Applicant.
- Supported stages: Screening, Technical Round 1, Technical Round 2, HR Round, Offered, Rejected.
- Added API to update and validate applicant pipeline stages.
- Added colored pipeline-stage indicators in the Job Applicant list.
- Added an API to count applicants by pipeline stage created today.

## API Methods
- `interview_pipeline.api.applicant.update_pipeline_stage`
- `interview_pipeline.api.applicant.get_pipeline_stage_counts`

## Validation
- Checked required applicant ID.
- Checked valid pipeline stages.
- Checked applicant existence.
- Tested successful stage updates.
- Tested invalid stage rejection.
- Verified dashboard count API.

## Technology
Python, Frappe Framework, JavaScript, MariaDB.

## Setup
Install the `interview_pipeline` app on a Frappe site and run:

`bench build --app interview_pipeline`

## Status
Week 2 Day 1 implementation completed.
