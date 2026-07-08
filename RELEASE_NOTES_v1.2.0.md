## OCM Generator v1.2.0

**Major release** with bulk PDF UX improvements, NOC code refactoring, sample data buttons, and template input validation.

### Features

- **Bulk PDF Download UX**: Added real-time progress counter (`Generating PDFs: 3/10`) with async yielding so browser repaints between iterations
- **Confirmation Prompt**: Batch downloads exceeding 20 PDFs now show a confirmation dialog to prevent accidental large downloads
- **Failure Tracking**: Added `(X failed)` toast feedback for partial batch errors
- **Shared Download Helper**: Created `downloadBulkPDFs()` function to eliminate duplicated download logic between OCM and NOC tabs
- **Sample Data Buttons**: Added `Load Sample Data` buttons on Bulk OCM, Bulk NOC, and Template tabs for quick testing

### Improvements

- **NOC PDF Format Upgraded**: `generateNOCForPDF` now uses richer Helvetica format with Property Details table and Distribution Company Details
- **NOC Download Simplified**: `downloadCurrentBulkNOCPDF` reduced from ~195 lines to ~15 lines by reusing `generateNOCForPDF`
- **Template Validation**: Added input validation to Save Template button (font size 8-16, line spacing 3-8, margin 10-40, valid email, non-empty logo/sender)

### Bug Fixes

- Fixed template input validation placement (moved from Load Sample to Save handler)
- Fixed string comparison bug in numeric validation (select elements return strings)
- Fixed NOC form fieldset nesting that broke tab switching
- Fixed toolbar button alignment and signature spacing

### Sample Data

- **Bulk OCM**: 3 sample hotel entries with complete data
- **Bulk NOC**: 3 sample property entries with distribution company info
- **Template**: Sample config with brand color #0d47a1, logo fabHOTELS, sender Priya Mehta

### Stats

- 1 file changed: `index.html`
- 2,526 insertions, 232 deletions
