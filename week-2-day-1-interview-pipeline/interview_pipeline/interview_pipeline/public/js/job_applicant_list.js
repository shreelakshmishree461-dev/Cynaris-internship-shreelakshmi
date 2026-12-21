frappe.listview_settings["Job Applicant"] =
    frappe.listview_settings["Job Applicant"] || {};

const settings = frappe.listview_settings["Job Applicant"];

settings.add_fields = [
    ...(settings.add_fields || []),
    "pipeline_stage"
];

const originalGetIndicator = settings.get_indicator;

settings.get_indicator = function (doc) {
    const stageColors = {
        "Screening": "orange",
        "Technical Round 1": "blue",
        "Technical Round 2": "blue",
        "HR Round": "purple",
        "Offered": "green",
        "Rejected": "red"
    };

    if (doc.pipeline_stage && stageColors[doc.pipeline_stage]) {
        return [
            __(doc.pipeline_stage),
            stageColors[doc.pipeline_stage],
            "pipeline_stage,=," + doc.pipeline_stage
        ];
    }

    if (originalGetIndicator) {
        return originalGetIndicator.call(this, doc);
    }
};
