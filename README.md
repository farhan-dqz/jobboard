# JobFlow - Premium Job Board

A stunning job board website with yellow and white premium theme, glassmorphism effects, and Google Sheets integration.

## Features

- **Premium Design**: Yellow and white theme with glassmorphism effects
- **Job Posting**: Post job vacancies with detailed information
- **Job Applications**: Apply for jobs with resume and cover letter
- **Google Sheets Integration**: Sync jobs and applications to Google Sheets
- **Responsive Design**: Works on all devices
- **Smooth Animations**: Premium transitions and scroll effects

## Google Sheets Integration Setup

### Step 1: Create Google Sheets

1. Create a new Google Sheet
2. Create two sheets: "Jobs" and "Applications"
3. Add the following headers to the "Jobs" sheet:
   - id, title, company, location, type, salary, description, requirements, postedDate, logo
4. Add the following headers to the "Applications" sheet:
   - id, jobId, jobTitle, company, fullName, email, phone, resume, coverLetter, appliedDate, status

### Step 2: Publish to Web

1. Go to File → Share → Publish to web
2. Select the "Jobs" sheet
3. Click "Publish"
4. Copy the URL - this is your `jobsSheetUrl`
5. Repeat for "Applications" sheet

### Step 3: Get API Key (Optional - for write access)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google Sheets API
4. Create API credentials
5. Copy the API key

### Step 4: Update Configuration

Update the `GOOGLE_SHEETS_CONFIG` in `src/hooks/useJobs.ts`:

```typescript
const GOOGLE_SHEETS_CONFIG = {
  jobsSheetUrl: 'YOUR_JOBS_SHEET_URL',
  applicationsSheetUrl: 'YOUR_APPLICATIONS_SHEET_URL',
  apiKey: 'YOUR_API_KEY',
};
```

### Step 5: Enable Write Access (Optional)

For full read/write access, you'll need to use Google Apps Script:

1. Go to Extensions → Apps Script
2. Create a new script
3. Deploy as web app
4. Use the web app URL in your application

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Technologies Used

- React + TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui
- Lucide Icons

## License

MIT
