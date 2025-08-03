# 🔍 Peekon - Website Performance Monitoring Tool

**Professional Website Health & Performance Monitoring Made Simple**

Peekon is a powerful, automated website monitoring solution that helps businesses ensure their websites are running smoothly 24/7. Think of it as a digital health checkup for your websites - it continuously visits your sites, interacts with them like a real user would, and reports any issues it finds.

---

## ⚡ Quick Start (2 Minutes)

**Already have Node.js installed? Get monitoring in 2 minutes:**

1. **Open Terminal/PowerShell** in your Peekon folder
2. **Install:** `npm install`
3. **Configure:** Edit `urls.json` with your website URLs
4. **Run:** `npm start`
5. **Check Results:** Look in `screenshots` folder and `network_errors.csv`

**Don't have Node.js?** Follow the detailed setup guide below ⬇️

---

## 🌟 What Does Peekon Do?

### In Simple Terms
Imagine having a dedicated employee whose job is to visit your websites every day, click around, try to log in, and take notes about anything that goes wrong. That's exactly what Peekon does, but it works 24/7 without breaks, never gets tired, and can monitor multiple websites simultaneously.

### Key Benefits
- **Early Problem Detection**: Catches website issues before your customers notice them
- **Automated Monitoring**: Works around the clock without human intervention
- **Detailed Reports**: Provides clear information about what went wrong and when
- **Visual Evidence**: Takes screenshots when problems occur for easy troubleshooting
- **Cost-Effective**: Much cheaper than hiring dedicated monitoring staff

---

## 🎯 Who Should Use Peekon?

### Perfect For:
- **E-commerce Businesses**: Ensure your online store is always accessible to customers
- **Service Companies**: Monitor booking systems, customer portals, and admin panels
- **Marketing Agencies**: Keep track of multiple client websites
- **IT Departments**: Proactive monitoring to prevent downtime
- **Small Business Owners**: Affordable way to monitor your online presence

### Industries That Benefit:
- Online retailers and marketplaces
- Hotels and travel booking sites
- SaaS companies with web applications
- Digital marketing agencies
- Any business with an online presence

---

## 🔧 What Peekon Monitors

### Website Health Checks
- **Loading Speed**: How fast your website loads for visitors
- **Broken Links**: Links that don't work or lead to error pages
- **Failed Requests**: When parts of your website fail to load properly
- **Server Errors**: When your website returns error messages to visitors

### User Experience Testing
- **Login Functionality**: Automatically tests if login systems work
- **Form Submissions**: Checks if contact forms and other forms function properly
- **Navigation**: Ensures all important pages are accessible
- **Mobile Responsiveness**: Verifies your site works on different screen sizes

### Documentation & Evidence
- **Error Logs**: Detailed records of all issues found
- **Screenshots**: Visual proof of problems for easy troubleshooting
- **Timestamps**: Exact times when issues occurred
- **CSV Reports**: Spreadsheet-friendly data for analysis

---

## 📊 What You Get

### 1. Automated Reports
- **CSV Files**: Easy-to-read spreadsheets with all error data
- **Timestamps**: Know exactly when problems occurred
- **Error Descriptions**: Clear explanations of what went wrong
- **Affected URLs**: See which specific pages had issues

### 2. Visual Evidence
- **Screenshots**: Automatic pictures taken when errors occur
- **Before/After Comparisons**: See how your site looks over time
- **Mobile vs Desktop**: Compare how your site appears on different devices

### 3. Performance Insights
- **Load Time Tracking**: Monitor how fast your pages load
- **Error Frequency**: Identify recurring problems
- **Site Comparisons**: Compare performance across multiple websites

---

## 🚀 Getting Started

### What You Need
- A computer with internet connection (Windows, Mac, or Linux)
- A list of website URLs you want to monitor
- Login credentials for websites you want to monitor (optional)
- About 15 minutes to set up (first time only)

### 📋 Step-by-Step Setup (Beginner-Friendly)

#### Step 1: Prepare Your Computer
**For Windows Users:**
1. Open PowerShell (search "PowerShell" in Start menu)
2. Navigate to your Peekon folder using: `cd path\to\your\Peekon\folder`

**For Mac/Linux Users:**
1. Open Terminal (search "Terminal" in applications)
2. Navigate to your Peekon folder using: `cd path/to/your/Peekon/folder`

#### Step 2: Install Dependencies (One-Time Setup)
Type this command and press Enter:
```bash
npm install
```
*This downloads all the necessary components Peekon needs to work. It may take a few minutes.*

#### Step 3: Configure Your Websites to Monitor
1. **Find the file called `urls.json`** in your Peekon folder
2. **Open it with any text editor** (Notepad on Windows, TextEdit on Mac)
3. **Replace the example URLs** with your actual website URLs
4. **Save the file**

**Example:** If you want to monitor your business website and online store:
```json
[
  "https://www.yourbusiness.com/",
  "https://shop.yourbusiness.com/",
  "https://admin.yourbusiness.com/login"
]
```

**❗ Important:** 
- Each URL must be in quotes
- Add a comma after each URL except the last one
- Keep the square brackets `[` and `]`

#### Step 4: Set Up Login Credentials (Optional)
If you want Peekon to automatically try logging into your sites:

1. **Copy the `.env.example` file** and rename it to `.env`
2. **Open the `.env` file** with a text editor
3. **Replace the example email and password** with real credentials:
```
EMAIL=your-actual-email@example.com
PASSWORD=your-actual-password
```
4. **Save the file**

**🔒 Security Note:** These credentials stay on your computer only - they're never sent anywhere else.

#### Step 5: Run Peekon
In your PowerShell/Terminal window, type:
```bash
npm start
```

**What happens next:**
- A browser window will open automatically
- Peekon will visit each website in your list
- You'll see progress messages in the terminal
- Screenshots will be saved in the `screenshots` folder
- Error reports will be saved in `network_errors.csv`
- The process takes about 60 seconds per website

#### Step 6: Review Your Results
After Peekon finishes:
1. **Check the `screenshots` folder** - Contains pictures of each website
2. **Open `network_errors.csv`** - Contains detailed error reports (can be opened in Excel)
3. **Read the terminal messages** - Shows real-time progress and summary

### 🔄 Running Peekon Again
Once set up, running Peekon is simple:
1. Open PowerShell/Terminal
2. Navigate to your Peekon folder: `cd path\to\Peekon`
3. Run: `npm start`
4. Wait for completion and check results

### Supported Websites
Peekon works with virtually any website including:
- WordPress sites
- E-commerce platforms (Shopify, WooCommerce, etc.)
- Custom web applications
- Admin panels and dashboards
- Booking systems
- Customer portals

---

## ⚙️ URL Configuration

### Managing Your Website List

Peekon uses a simple `urls.json` file to manage which websites to monitor. This approach offers several advantages:

#### Easy Configuration
```json
[
  "https://www.yourwebsite.com/",
  "https://shop.yourwebsite.com/",
  "https://admin.yourwebsite.com/login",
  "https://api.yourwebsite.com/health"
]
```

#### Key Benefits
- **No Code Changes**: Add or remove websites without touching the main script
- **Instant Updates**: Changes take effect on the next monitoring run
- **Version Control**: Track changes to your monitoring list over time
- **Easy Backup**: Simple to backup and restore your URL configuration
- **Scalable**: Monitor 5 websites or 500 websites with the same ease

#### Adding New Websites
1. Open the `urls.json` file in any text editor
2. Add your new URL to the list (don't forget the comma!)
3. Save the file
4. Restart your monitoring - new sites will be included automatically

#### Best Practices
- **Use HTTPS**: Always prefer secure URLs when available
- **Include Login Pages**: Add specific login URLs for authenticated areas
- **Test URLs First**: Verify URLs work in your browser before adding them
- **Organize by Priority**: Put your most critical sites first in the list
- **Use Descriptive Domains**: Include subdomains that represent different services

#### Fallback Protection
If the `urls.json` file becomes corrupted or missing, Peekon automatically uses a set of fallback URLs to ensure monitoring continues. This prevents complete monitoring failure due to configuration issues.

#### Example Files Included
Your Peekon installation includes helpful example files:
- **`urls.json.example`** - Shows the correct format for your URL list
- **`.env.example`** - Shows how to set up login credentials

Simply copy these files and remove the `.example` part from their names, then edit them with your actual information.

---

## 🛠️ Troubleshooting Common Issues

### Problem: "npm is not recognized" or "command not found"
**Solution:** You need to install Node.js first
1. Go to [nodejs.org](https://nodejs.org/)
2. Download and install the LTS version
3. Restart your computer
4. Try the setup again

### Problem: "Cannot find urls.json file"
**Solution:** 
1. Make sure you're in the correct Peekon folder
2. Check if the file exists - if not, copy `urls.json.example` and rename it to `urls.json`
3. Edit the new file with your website URLs

### Problem: Browser doesn't open automatically
**Solution:** This is normal on some systems
- Look for progress messages in your terminal
- Screenshots and reports are still being generated
- Check the `screenshots` folder after completion

### Problem: "Permission denied" errors
**Solution:**
- **Windows:** Run PowerShell as Administrator (right-click PowerShell → "Run as administrator")
- **Mac/Linux:** Add `sudo` before the command: `sudo npm install`

### Problem: Websites aren't loading or showing errors
**Solution:**
1. Check your internet connection
2. Verify the URLs in your `urls.json` file are correct
3. Some websites may block automated access - this is normal
4. Check if the websites work in your regular browser

### Problem: No error reports generated
**Solution:** This means no errors were found - which is good!
- Screenshots are still saved in the `screenshots` folder
- Check the terminal messages for confirmation

---

## 📊 Understanding Your Results

### Screenshot Files
- **Location:** `screenshots` folder
- **Naming:** `websitename_timestamp.png`
- **Purpose:** Visual record of how each website looked during monitoring
- **Size:** Full-page screenshots (may be large files)

### CSV Error Reports
- **Location:** `network_errors.csv` file
- **Opens with:** Excel, Google Sheets, or any text editor
- **Contains:** Detailed information about any problems found
- **Updates:** New errors are added to the same file each time you run Peekon

### CSV File Columns Explained:
- **Timestamp:** When the error occurred
- **Site:** Which website had the problem  
- **Request URL:** The specific page or file that failed
- **Method:** Type of request (usually GET or POST)
- **Error Message:** What went wrong in simple terms
- **Status Code:** Technical error number (404, 500, etc.)
- **Screenshot:** Name of the screenshot file taken when error occurred

### Terminal Messages
Real-time information while Peekon runs:
- `🌐 Visiting:` - Currently checking this website
- `🔐 Login form detected` - Found and filled in login form
- `📸 Screenshot saved:` - Picture saved successfully
- `✅ No network issues detected` - Website is working perfectly
- `❌ Request failed:` - Something went wrong with this request
- `📝 Logged X error(s) to CSV` - Found and recorded problems

---

## 💼 Business Value

### Cost Savings
- **Prevent Lost Sales**: Catch e-commerce issues before customers experience them
- **Reduce Support Tickets**: Fix problems before users report them
- **Minimize Downtime**: Early detection means faster resolution
- **Staff Efficiency**: Automated monitoring frees up your team for other tasks

### Competitive Advantage
- **Reliability**: Your websites work when competitors' don't
- **Customer Trust**: Consistent performance builds customer confidence
- **SEO Benefits**: Search engines favor fast, reliable websites
- **Professional Image**: Shows you take your online presence seriously

### Risk Management
- **Compliance**: Maintain required uptime for regulated industries
- **SLA Monitoring**: Ensure you meet service level agreements
- **Reputation Protection**: Prevent negative reviews due to website issues
- **Data Security**: Monitor for security-related errors and breaches

---

## 📈 Understanding the Reports

### Error Types Explained

#### Network Errors
- **What it means**: Parts of your website failed to load
- **Common causes**: Server overload, broken connections, missing files
- **Impact**: Visitors may see broken images, buttons that don't work, or slow loading

#### HTTP Status Errors
- **What it means**: Your server returned an error code
- **Common examples**: 
  - 404 = Page not found
  - 500 = Server error
  - 403 = Access denied
- **Impact**: Visitors can't access certain pages or features

#### Login Issues
- **What it means**: The automated login attempt failed
- **Common causes**: Changed passwords, updated login forms, security changes
- **Impact**: Customers may not be able to access their accounts

### Reading Your CSV Reports
The CSV files contain columns like:
- **Timestamp**: When the error occurred
- **Site**: Which website had the problem
- **Request URL**: The specific page or resource that failed
- **Method**: How the request was made (GET, POST, etc.)
- **Error Message**: Description of what went wrong
- **Status Code**: Technical error code for debugging
- **Screenshot**: Link to visual evidence

---

## 🛡️ Security & Privacy

### Data Protection
- **Local Storage**: All data stays on your computer
- **No Cloud Upload**: Screenshots and reports aren't sent anywhere
- **Credential Security**: Login details are stored securely on your machine
- **Privacy Compliant**: Meets GDPR and other privacy requirements

### Best Practices
- Use dedicated monitoring accounts when possible
- Regularly update login credentials
- Review reports for any unauthorized access attempts
- Keep your monitoring computer secure

---

## 🔧 Technical Requirements

### System Requirements
- **Operating System**: Windows, Mac, or Linux
- **Memory**: At least 4GB RAM recommended
- **Storage**: 1GB free space for screenshots and reports
- **Internet**: Stable broadband connection
- **Browser**: Chrome/Chromium (automatically managed)

### Optional Enhancements
- **Scheduled Running**: Set up automatic monitoring times
- **Email Alerts**: Get notified immediately when issues occur
- **Custom Reporting**: Generate branded reports for clients
- **API Integration**: Connect with existing monitoring systems

---

## 🎯 Use Cases & Examples

### Example 1: E-commerce Store
**Scenario**: Online clothing retailer with 10,000 daily visitors
**Monitoring**: Product pages, checkout process, user accounts
**Benefit**: Detected payment processor failure at 2 AM, fixed before business hours
**Result**: Prevented estimated $50,000 in lost sales

### Example 2: Hotel Booking System
**Scenario**: Hotel chain with online reservation system
**Monitoring**: Booking forms, availability search, customer login
**Benefit**: Found broken booking form on mobile devices
**Result**: Increased mobile bookings by 25% after fix

### Example 3: Multi-Client Agency
**Scenario**: Digital agency managing 50+ client websites
**Monitoring**: All client sites for uptime and performance
**Benefit**: Proactive issue reporting improved client satisfaction
**Result**: Reduced client complaints by 80%, increased retention

---

## 📞 Support & Maintenance

### Getting Help
- **Documentation**: Comprehensive guides for all features
- **Community**: User forums for tips and best practices
- **Training**: Video tutorials for new users
- **Troubleshooting**: Step-by-step problem resolution guides

### Maintenance Requirements
- **Updates**: Periodic software updates for new features
- **Configuration**: Occasional URL or credential updates
- **Storage**: Regular cleanup of old screenshots and reports
- **Review**: Monthly review of monitoring results and trends

---

## 🚀 Future Roadmap

### Upcoming Features
- **Mobile App**: Monitor your sites from your phone
- **Advanced Analytics**: Deeper insights into performance trends
- **Custom Alerts**: Configure specific notifications for your needs
- **Team Collaboration**: Share reports and insights with your team
- **API Access**: Integrate with other business tools

### Integration Possibilities
- **Slack/Teams**: Get instant notifications in your chat platform
- **Email Systems**: Automated report delivery
- **Dashboard Tools**: Connect with existing business dashboards
- **Ticketing Systems**: Automatically create support tickets for issues

---

## 💡 Tips for Success

### Best Practices for Non-Technical Users

#### Getting Started Right
1. **Start Small**: Begin with your most important 3-5 websites in `urls.json`
2. **Test First**: Run Peekon once manually before setting up automation
3. **Backup Configuration**: Keep copies of your `urls.json` and `.env` files
4. **Choose Good Times**: Run monitoring when websites aren't too busy

#### Regular Monitoring Schedule
- **Daily**: For critical business websites (e-commerce, booking systems)
- **Weekly**: For informational websites (blogs, company pages)
- **Before Major Events**: Always check before sales, launches, or important dates
- **After Updates**: Run Peekon after making website changes

#### When to Be Concerned
**🚨 Immediate Action Needed:**
- Shopping cart or checkout errors
- Login systems not working
- Main homepage not loading
- Payment processing failures

**⚠️ Monitor and Fix Soon:**
- Individual page errors (404s)
- Slow loading images
- Contact form issues
- Search functionality problems

**ℹ️ Normal and Usually Okay:**
- Occasional network timeouts
- Third-party widget errors
- Social media integration hiccups
- Analytics or tracking errors

#### Reading Your Results Like a Pro
1. **Screenshots First**: Look at the visual evidence - does your site look right?
2. **Check Error Counts**: More than 10 errors per site needs attention
3. **Look for Patterns**: Same errors happening repeatedly are priority fixes
4. **Focus on User-Facing Issues**: Customer-visible problems come first
5. **Document and Track**: Keep notes about what you fix and when

#### Simple Maintenance Tasks
- **Weekly**: Review new error reports and screenshots
- **Monthly**: Clean up old screenshot files to save disk space
- **Quarterly**: Review and update your URL list
- **As Needed**: Update login credentials when passwords change

### Common Mistakes to Avoid
- Monitoring too many sites initially (overwhelming data)
- Ignoring minor errors that could indicate bigger problems
- Not updating login credentials when they change
- Checking reports only when problems are reported by users
- Forgetting to backup your `urls.json` configuration file
- Adding invalid URLs without testing them first

---

---

## 🎉 You're Ready to Go!

**Congratulations!** You now have everything you need to monitor your websites like a professional. Remember:

- **Start simple** with 3-5 important websites
- **Run regularly** - daily for critical sites, weekly for others  
- **Review results** - check screenshots and CSV files
- **Act on errors** - fix customer-facing issues first
- **Keep learning** - you'll get better at reading the reports over time

### Need Help?

If you get stuck:
1. **Check the troubleshooting section** above
2. **Verify your setup** - make sure Node.js is installed and you're in the right folder
3. **Start with the examples** - use the `.example` files as templates
4. **Test one website first** - make sure everything works before adding more

### What's Next?

Once you're comfortable with basic monitoring:
- Set up automated scheduled runs
- Create monitoring reports for your team
- Add more websites to your monitoring list
- Explore advanced configuration options

---

**Ready to start monitoring your websites like a pro?** Peekon makes website monitoring accessible to everyone, regardless of technical background. Start protecting your online presence today!

### Quick Command Reference
```bash
# First time setup
npm install

# Run monitoring
npm start

# Alternative run command
npm run monitor
```

---

*Peekon - Because your website's health matters to your business success.*  
*Made simple enough for everyone to use, powerful enough for professionals.* 