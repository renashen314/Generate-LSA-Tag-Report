# AEM Tags Export Script

## What is this script?

This Node.js script is built to automates the process of exporting LSA AEM tags to a CSV file.
This script fetches tag data directly from the AEM API and generates a structured CSV report.

**Output:** A CSV file with the following columns:

- **Title**: The display name of the tag
- **Tag Name**: The tag identifier/name

## Prerequisites

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **Access to AEM author environment** - You must be able to log in to AEM siteadmin
- **Text Editor** - VSCode, or any prefered text editor.
- **Basic terminal/command line knowledge**

## Setup Instructions

### Step 1: Installation and configurations

1. Check if Node.js is already installed:
   ```bash
   node --version
   ```
2. If not installed or version is below 18, download and install from [nodejs.org](https://nodejs.org/)

3. Clone or download this repository to your local machine

4. Navigate to the project folder in your terminal:

   ```bash
   cd path/to/aem-tags-export
   ```

5. Install Dependencies: Run the following command in the project folder:

   ```bash
   npm install
   ```

This installs the required `dotenv` package for managing environment variables.

### Step 2: Configure Your Credentials

1. Create a `.env` file in the project root:

   ```bash
   touch .env
   ```

2. Open the `.env` file in a text editor and add the following:
   ```bash
   API_URL=copied_api_url
   COOKIE=your_cookie_value_here
   ```

**How to get the api url and site cookie:**

1. Go to [AEM Tagging admin site](https://author.lsa.umich.edu/tagging)
2. Navigate to the department you wish to generate tag report for
3. Open browser DevTools (Right-click → Inspect, or press F12)
4. Go to the **Network** tab
5. Click **Count Usage** button. You should see a request show up in the Network panel.
6. Find the request named `[dapartment].tags.json` in the list
7. Click on it, then go to the **Headers** tab
8. Find `Request URL:` and copy the entire url
9. Paste this value in your `.env` file replacing `copied_api_url`
10. Scroll down to **Request Headers** section
11. Find `cookie:` and copy the entire value after it
12. Paste this value in your `.env` file replacing `your_cookie_value_here`

### Step 3: Change the output file name

1. Open `main.js` in your text editor
2. To specify a custom filename, modify the `filename` variable:

```js
const filename = "lsa_academic_tag_report_2.csv";
```

3. Change the string to your desired file name

### Step 4: Run the Script

Execute the script with:

```bash
node main.js
```

You should see output like:

```
Fetching tags from API...
✓ Exported 47 tags to lsa_academic_tag_report_2.csv
```

The CSV file will be created in the same folder as the script.

## How Does This Script Work?

### High-Level Overview

1. **Authentication**: Uses your browser session cookie to authenticate with AEM
2. **API Request**: Fetches tag data from the AEM tags API endpoint
3. **Data Processing**: Parses the JSON response and extracts relevant fields
4. **CSV Generation**: Converts the data to CSV format
5. **File Output**: Writes the CSV to a file on your local machine

### Detailed Workflow

```
┌─────────────────────────────────────┐
│ 1. Load credentials from .env file  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 2. Make authenticated GET request   │
│    to AEM tags API                  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 3. Receive JSON response with tag   │
│    objects containing metadata      │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 4. Extract fields: title, name,     │
│    tagID, count from each tag       │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 5. Format data as CSV rows          │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 6. Write to CSV file                │
└─────────────────────────────────────┘
```

### Code Breakdown

**1. Environment Setup**

```javascript
require("dotenv").config();
```

Loads credentials from `.env` file into `process.env`

**2. API Authentication**

```javascript
const response = await fetch(API_URL, {
  headers: {
    cookie: COOKIE,
    Referer: "https://author.lsa.umich.edu/tagging",
  },
  method: "GET",
});
```

Sends an authenticated HTTP GET request to the AEM API using your session cookie

**3. Data Parsing**

```javascript
const data = await response.json();
const tags = data.tags || [];
```

Converts the API response to JavaScript objects

**4. CSV Conversion**

```javascript
tags.forEach((tag) => {
  csvRows.push(`"${tag.title}","${tag.name}"`);
});
```

Iterates through each tag and formats it as a CSV row

**5. File Writing**

```javascript
fs.writeFileSync(filename, csvRows.join("\n"));
```

Writes all CSV rows to a file

## Troubleshooting

### "HTTP error! status: 401" or "HTTP error! status: 403"

**Problem:** Your cookie has expired or is invalid

**Solution:**

1. Log in to AEM again
2. Get a fresh cookie value from DevTools
3. Update your `.env` file with the new cookie

### "Missing API_URL or COOKIE in .env file"

**Problem:** `.env` file is not configured correctly

**Solution:**

1. Make sure `.env` file exists in the project root
2. Verify it contains both `API_URL` and `COOKIE` variables
3. Check for typos in variable names

### "node: command not found"

**Problem:** Node.js is not installed or not in your PATH

**Solution:** Install Node.js from [nodejs.org](https://nodejs.org/)

### Empty or No Tags Found

**Problem:** API returned no data

**Solution:**

1. Verify the API_URL is correct
2. Check that you have permission to access tags
3. Try accessing the URL directly in your browser while logged in

## Security Notes

⚠️ **Important Security Practices:**

1. **Never commit `.env` to version control** - It contains your authentication credentials
2. **Don't share your cookie value** - It's equivalent to your password
3. **Cookies expire** - You'll need to update them periodically
4. **Use `.gitignore`** - The project includes a `.gitignore` file that excludes `.env`

## File Structure

```
get-lsa-tags/
├── .env                       # Your credentials (DO NOT COMMIT)
├── .gitignore                 # Excludes .env from Git
├── main.js                    # Entry point - run this file
├── generate_tag_report.js     # Core exportTags function
├── package.json               # Node.js dependencies
├── package-lock.json          # Locked dependency versions
├── README.md                  # This file
└── lsa_academic_tag_report_2.csv # Generated output (created after running)
```

## Support

If you encounter issues:

1. Check the Troubleshooting section above
2. Verify your Node.js version: `node --version` (should be 18+)
3. Ensure you're logged in to AEM and your cookie is fresh
4. Contact the script maintainer for additional help

## License

Internal use only - University of Michigan LSA
