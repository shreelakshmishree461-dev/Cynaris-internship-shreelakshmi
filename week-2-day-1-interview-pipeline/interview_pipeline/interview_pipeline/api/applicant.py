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


@frappe.whitelist()
def update_pipeline_stage(applicant_id, stage):
    """Update and validate a Job Applicant's pipeline stage."""

    if not applicant_id:
        frappe.throw(_("Applicant ID is required."))

    if stage not in PIPELINE_STAGES:
        frappe.throw(_("Invalid pipeline stage: {0}").format(stage))

    if not frappe.db.exists("Job Applicant", applicant_id):
        frappe.throw(_("Job Applicant {0} does not exist.").format(applicant_id))

    applicant = frappe.get_doc("Job Applicant", applicant_id)
    applicant.pipeline_stage = stage
    applicant.save()

    return {
        "success": True,
        "applicant_id": applicant.name,
        "pipeline_stage": applicant.pipeline_stage,
        "message": _("Pipeline stage updated successfully."),
    }


@frappe.whitelist()
def get_pipeline_stage_counts():
    """Return today's Job Applicant count for each pipeline stage."""
    today = frappe.utils.today()

    counts = frappe.db.sql(
        """
        SELECT pipeline_stage, COUNT(name) AS total
        FROM `tabJob Applicant`
        WHERE creation BETWEEN %s AND %s
        GROUP BY pipeline_stage
        """,
        (f"{today} 00:00:00", f"{today} 23:59:59"),
        as_dict=True,
    )

    count_by_stage = {
        row.pipeline_stage: row.total for row in counts
    }

    return [
        {
            "pipeline_stage": stage,
            "total": count_by_stage.get(stage, 0),
        }
        for stage in PIPELINE_STAGES
    ]
