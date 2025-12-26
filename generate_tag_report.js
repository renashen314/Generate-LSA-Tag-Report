require("dotenv").config();
const fs = require("fs");

async function exportTags(filename = "english_tag_report.csv") {
  try {
    const API_URL = process.env.API_URL;
    const COOKIE = process.env.COOKIE;

    console.log("Fetching tags from API...");

    // Alternatively, replace the follow fetch config and paste the content from Copy as fetch(Node.js) directly
    // Manually edit pagination query param to get all results
    // const response = await *paste here*;

    const response = await fetch(API_URL, {
      headers: {
        cookie: COOKIE,
        Referer: "https://author.lsa.umich.edu/tagging",
      },
      method: "GET",
    });

    //Do not modify the following lines

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const tags = data.tags || [];
    // Convert to CSV
    const csvRows = ["Title,Tag Name"];

    tags.forEach((tag) => {
      csvRows.push(`"${tag.title}","${tag.name}"`);
    });

    fs.writeFileSync(filename, csvRows.join("\n"));
    console.log(`✓ Exported ${tags.length} tags to ${filename}`);
  } catch (error) {
    console.error(error);
  }
}

module.exports = { exportTags };
