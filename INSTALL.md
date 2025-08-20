# Installation Guide for Graben Energy Nigeria Limited Website

This guide will help you set up and run the Graben Energy Nigeria Limited website locally on your machine.

## Prerequisites

- [Node.js](https://nodejs.org/) (version 14 or higher)
- npm (comes with Node.js)

## Installation Steps

1. Clone or download this repository to your local machine.

2. Open a terminal or command prompt and navigate to the project directory:

   ```bash
   cd path/to/graben-energy-website
   ```

3. Install dependencies (if any):

   ```bash
   npm install
   ```

4. Download placeholder images for the website:

   ```bash
   npm run download-images
   ```

   This will download placeholder images from Unsplash and place them in the `website/images` directory.

5. Start the local development server:

   ```bash
   npm start
   ```

   This will start a local server at http://localhost:3000.

6. Open your web browser and navigate to:

   ```
   http://localhost:3000
   ```

   You should now see the Graben Energy Nigeria Limited website running locally.

## Quick Setup

If you want to download images and start the server in one command, use:

```bash
npm run setup
```

## Folder Structure

- `website/` - Contains all website files
  - `css/` - CSS stylesheets
  - `js/` - JavaScript files
  - `images/` - Image files (downloaded by the script)
  - `*.html` - HTML pages

## Customizing the Website

### Replacing Images

To replace the placeholder images with actual company images:

1. Prepare your images with the same names as the placeholder images
2. Place them in the `website/images` directory, overwriting the existing placeholder images

### Modifying Content

1. Edit the HTML files in the `website/` directory using any text editor
2. Save the changes and refresh your browser to see the updates

## Deployment

When you're ready to deploy the website to a production server:

1. Upload all files in the `website/` directory to your web hosting server
2. Ensure the server is configured to serve HTML files
3. Make sure all links and paths are correct for your production environment

## Troubleshooting

### Images Not Loading

- Check that the images were downloaded correctly to the `website/images` directory
- Verify that the image paths in the HTML files match the actual image filenames
- Make sure the image formats are supported by web browsers (jpg, png, gif, etc.)

### Server Won't Start

- Ensure Node.js is installed correctly
- Check if port 3000 is already in use by another application
- If port 3000 is in use, modify the `PORT` constant in `server.js` to use a different port

### Browser Shows Errors

- Check the browser's developer console for specific error messages
- Verify that all file paths in the HTML, CSS, and JavaScript files are correct
- Ensure all referenced files exist in the correct locations

## Support

If you encounter any issues or need assistance, please contact the website administrator.