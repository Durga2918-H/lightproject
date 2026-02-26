# 3D Lighting Catalog - AI Product Identifier

A browser-based 3D lighting catalog with AI-powered product identification. No backend required - runs entirely in the browser!

## Features

- 🏠 **Interactive 3D Room**: Navigate through a fully rendered 3D showroom
- 💡 **Clickable Products**: Click on any light fixture to view details
- 📷 **AI Image Recognition**: Upload photos to identify matching products
- 🔍 **Similar Products**: Find visually similar items from the catalog
- 📱 **Responsive Design**: Works on desktop and mobile devices

## How to Run

1. **Clone or download** this repository
2. **Open the folder** in VS Code
3. **Run with Live Server**:
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html`
   - Select "Open with Live Server"
   
   OR simply double-click `index.html` to open in browser

## Usage

- **Navigate**: Click and drag to rotate view, scroll to zoom
- **View Products**: Click on any light fixture to see details
- **Upload Image**: Click the camera button (bottom-right) to upload a photo
- **Find Similar**: The AI will identify the product or show similar items

## Technologies Used

- Three.js for 3D rendering
- TensorFlow.js with MobileNet for image recognition
- Pure HTML/CSS/JavaScript - no backend required

## Product Database

Includes over 40 lighting products from the provided catalogs with complete specifications:
- Item numbers
- Lamp types
- Dimensions
- Finishes
- Materials
- Prices

## Notes

- The AI model runs locally in your browser
- First load may take a few seconds to download the MobileNet model
- All product data is stored locally in `data/products.js`