import frappe
from frappe import _


PIPELINE_STAGES = [
    "Screening",
    "Technical Round 1",
    "Technical Round 2",
    "HR Round",
    "Offered",
    "Rejected",
]


def get_context(context):
    context.no_cache = 1

    if frappe.session.user == "Guest":
        frappe.local.response["http_status_code"] = 403
        frappe.throw(_("Please log in to view the Interview Pipeline."))

    context.title = _("Interview Pipeline")

    applicants = frappe.get_list(
        "Job Applicant",
        fields=[
            "name",
            "applicant_name",
            "job_title",
            "pipeline_stage",
        ],
        order_by="modified desc",
        page_length=100,
    )

    context.pipeline_columns = []

    for stage in PIPELINE_STAGES:
        stage_applicants = [
            applicant
            for applicant in applicants
            if applicant.pipeline_stage == stage
        ]

        context.pipeline_columns.append({
            "stage": stage,
            "applicants": stage_applicants,
            "count": len(stage_applicants),
        })
