import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Backend test
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "OpporHub backend is running!"
    });
});

// Get jobs and internships
app.get("/api/opportunities", async (req, res) => {
    try {
        const category = String(req.query.category || "jobs");
        const keyword = String(req.query.q || "").trim();
        const location = String(req.query.location || "India").trim();

        if (!["jobs", "internships"].includes(category)) {
            return res.status(400).json({
                success: false,
                message: "Only jobs and internships are currently supported."
            });
        }

        const appId = process.env.ADZUNA_APP_ID;
        const appKey = process.env.ADZUNA_APP_KEY;

        if (
            !appId ||
            !appKey ||
            appId === "YOUR_APP_ID" ||
            appKey === "YOUR_APP_KEY"
        ) {
            return res.status(503).json({
                success: false,
                message: "Adzuna API credentials are missing. Configure server/.env."
            });
        }

        const searchTerm =
            category === "internships"
                ? `${keyword} internship`.trim()
                : keyword || "fresher graduate";

        const params = new URLSearchParams({
            app_id: appId,
            app_key: appKey,
            results_per_page: "30",
            what: searchTerm,
            where: location,
            "content-type": "application/json"
        });

        const apiURL =
            `https://api.adzuna.com/v1/api/jobs/in/search/1?${params.toString()}`;

        const response = await fetch(apiURL);

        if (!response.ok) {
            console.error("Adzuna response:", response.status);

            return res.status(502).json({
                success: false,
                message: "The opportunity provider could not return results."
            });
        }

        const data = await response.json();

        const results = (data.results || []).map((job) => ({
            id: job.id,
            title: job.title || "Untitled opportunity",
            company: job.company?.display_name || "Not specified",
            location: job.location?.display_name || "Not specified",
            description: job.description || "No description available.",
            salary:
                job.salary_min && job.salary_max
                    ? `${job.salary_min} - ${job.salary_max}`
                    : "Not specified",
            posted: job.created || "",
            source: "Adzuna",
            applyLink: job.redirect_url || "",
            category
        }));

        res.json({
            success: true,
            count: results.length,
            results: results
        });

    } catch (error) {
        console.error("Backend error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch opportunities. Please try again."
        });
    }
});

// Unknown API route
app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found."
    });
});

// Start server
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("OpporHub Backend Started");
    console.log(`http://localhost:${PORT}`);
    console.log("--------------------------------");
});