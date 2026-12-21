import frappe
from frappe import _


def get_context(context):
    context.no_cache = 1

    if frappe.session.user == "Guest":
        frappe.local.response["http_status_code"] = 403
        frappe.throw(_("Please log in to view the Interview Pipeline."))

    context.title = _("Interview Pipeline")

    context.applicants = frappe.get_list(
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
