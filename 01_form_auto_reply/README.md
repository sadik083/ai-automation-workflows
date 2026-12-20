# Form to Sheet & Auto Email Automation

> Built by **Md Sadik Hasan** | **AutoNest**
>
> GitHub: [sadik083](https://github.com/sadik083)

## What it does

When someone submits a Google Form:

1. A Google Apps Script sends the submission to an n8n webhook
2. n8n saves the details as a new row in Google Sheets
3. n8n sends an automatic confirmation email through Gmail

No manual work is needed after setup.

**Useful for:** lead collection, order forms, event registration, customer feedback.

## Flow

```
Google Form -> Apps Script (Code.gs) -> n8n Webhook -> Google Sheets -> Gmail
```

## Tools used

| Tool | Purpose |
|---|---|
| Google Forms | Collect data |
| Google Apps Script | Send form data to n8n |
| n8n | Workflow automation |
| Google Sheets | Store data |
| Gmail | Send confirmation email |

## Form questions

| Question | Type |
|---|---|
| Name ? | Short answer |
| Email ? | Short answer |
| Phone ? | Short answer |

## Google Sheet columns

| Timestamp | Email address | Name ? | Email ? | Phone ? |
|---|---|---|---|---|
| 20/12/2026 10:00:00 | user1@example.com | Test User 1 | user1@example.com | 01XXXXXXXXX |

(Sample data only.)

## Screenshots

### 1. Google Form
![Google Form](screenshots/form.png)

### 2. Google Sheet (data saved automatically)
![Google Sheet](screenshots/sheet.png)

## Files

- `Code.gs` - Apps Script code
- `workflow.json` - n8n workflow export (secrets removed)

## Setup

1. Create a Google Form with Name, Email and Phone questions, and link it to a Google Sheet
2. In n8n, import `workflow.json`
3. Connect your own Google Sheets and Gmail credentials, then choose your sheet
4. Copy the **Production URL** of the Webhook node
5. In the Form's Apps Script, paste `Code.gs` and replace `YOUR_N8N_WEBHOOK_URL_HERE` with that URL
6. Add an **On form submit** trigger for `onFormSubmit`
7. Activate the n8n workflow and submit the form to test

## License

(c) 2026 **Md Sadik Hasan** | **AutoNest**. All rights reserved.

This project is public for learning and demonstration only. Copying, reselling, or delivering it to clients as your own work is not allowed without written permission.

## Contact

Want a similar automation for your business?
Email: sadikhasan.dev@gmail.com
