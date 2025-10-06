require("dotenv").config();
const fs = require("fs");

async function exportTags(filename = "english_tag_report.csv") {
  try {
    const API_URL = process.env.API_URL;
    const COOKIE = process.env.COOKIE;

    console.log("Fetching tags from API...");

    //Alternatively, replace the follow fetch config and paste the content from Copy as fetch(Node.js) directly
    //const response = await (PASTE HERE)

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
    const csvRows = ["Title,Tag,TagID,Count"];

    tags.forEach((tag) => {
      csvRows.push(`"${tag.title}","${tag.name}","${tag.tagID}",${tag.count}`);
    });

    fs.writeFileSync(filename, csvRows.join("\n"));
    console.log(`✓ Exported ${tags.length} tags to ${filename}`);
  } catch (error) {
    console.error(error);
  }
}

//Enter your filename here
const filename = "default_tag_report";
exportTags(filename);
