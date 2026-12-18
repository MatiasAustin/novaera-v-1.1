# NOVAERA - Content Management Guide (CMS User Manual)

This user manual outlines the procedures for non-technical staff to create, modify, and delete website content through the **NOVAERA Content Management System (CMS)**, and explains how code-based elements like packages and services are adjusted.

---

## 1. Entering the CMS Interface

### Navigation
1. Enter the Administrative control panel.
2. Select the **Content CMS** tab in the sidebar navigation menu.
3. If running in Local Simulation Mode, ensure your active role is set to **Admin** or **Operations** (role directory controls are positioned in the bottom-left profile slot).

---

## 2. Managing Dynamic Content Sections

The CMS interface supports four distinct content sections. Click the tabs at the top of the interface to switch between them:

### A. Blog & Insights Archive
- **Fields:**
  - **Article Title:** The display heading. *(Automated slug converter will format this title into a URL endpoint, e.g. "How Local Brands Scale" becomes `/insights/how-local-brands-scale`)*.
  - **Category:** Dropdown representing the primary capability pillar.
  - **Read Time:** Reading estimation label (e.g. `5 Min Read`).
  - **Summary:** A brief (1-2 sentences) excerpt displayed in grids.
  - **Full Content Body:** The text of the article. **Important:** Separate paragraphs with a double enter (empty line) so the system parses and formats paragraphs correctly on the front-end layout.
- **Save Path:** Saved dynamically into the `cms_blogs` store.

### B. Case Studies
- **Fields:**
  - **Client Name:** E.g., `AURA Bistro`.
  - **Case study category:** Dropdown matching the service capability area.
  - **Case Title:** High-converting subtitle (e.g., `Restaurant Launch Campaign`).
  - **Metric Score:** The primary visual metric highlights (e.g. `+245%` or `127 Leads`).
  - **Metric Label:** Description of the metric (e.g. `Reach Growth` or `Qualified Signups`).
  - **Detailed Challenge:** Detailed paragraph explaining the client's starting problem.
  - **Summary Excerpt:** Quick summary description for the landing page card grids.
- **Save Path:** Saved dynamically into the `cms_cases` store.

### C. FAQ Archive
- **Fields:**
  - **FAQ Question:** Clear user query (e.g., `What makes NOVAERA different?`).
  - **FAQ Answer:** Clear text explaining the answer.
- **Save Path:** Saved dynamically into the `cms_faqs` store.

### D. Team Directory
- **Fields:**
  - **Partner Name:** Team member's display name.
  - **Role Title:** Position (e.g., `Technical Partner`).
  - **Biographical notes:** A short professional summary of credentials.
- **Save Path:** Saved dynamically into the `cms_team` store.

---

## 3. Creating, Editing & Deleting Content

### How to Create an Entry
1. Select the tab matching your content (e.g. **Blogs/Articles**).
2. Click **ADD ENTRY** in the top right.
3. Fill out the form fields. Ensure all fields with an asterisk (`*`) are provided.
4. Click **RELEASE CMS ENTRY**. The list will refresh, and the entry will appear instantly on the public website.

### How to Edit an Entry
1. Select the content tab.
2. Find your target entry and click the **Pencil Icon** (Edit) on the right.
3. Update the fields in the editor overlay.
4. Click **RELEASE CMS ENTRY** to save changes.

### How to Delete an Entry
1. Find your target entry on the dashboard and click the **Trash Icon** (Delete).
2. Confirm the alert popup: *"Confirm content delete? This action is permanent."*
3. The content is removed from the website instantly.

---

## 4. Customizing Services and Packages (For Developers)

To maintain premium, high-speed visual animations and custom layouts, service listings and pricing packages are engineered directly in code files. Non-technical users cannot edit these directly from the CMS, but developers can modify them easily:

### Editing Services & Pillars
The specifications, icons, and summaries for the three core pillars (Brand Visibility, Customer Acquisition, Digital Infrastructure) are stored in:
- [app/services/page.tsx](file:///f:/EXPERIMEN/novaera/app/services/page.tsx) inside the `pillars` array.

### Editing Pricing Packages
The features, pricing details, and CTAs for packages like **NOVA STARTER** or **NOVA GROWTH** are configured in:
- [app/page.tsx](file:///f:/EXPERIMEN/novaera/app/page.tsx) inside the `packages` state array (around line 52).

To update a feature or pricing:
1. Open the file [app/page.tsx](file:///f:/EXPERIMEN/novaera/app/page.tsx).
2. Locate the `setPackages` list inside the first `useEffect`.
3. Edit the strings inside the `features` or `price` keys.
4. Commit the file to Git; Vercel will rebuild the static website automatically in under 4 minutes.
