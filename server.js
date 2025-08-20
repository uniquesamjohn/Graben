const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const WEBSITE_DIR = path.join(__dirname, 'website');

// MIME types for different file extensions
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'font/otf'
};

// Create HTTP server
const server = http.createServer((req, res) => {
  console.log(`Request: ${req.method} ${req.url}`);
  
  // Handle favicon.ico request
  if (req.url === '/favicon.ico') {
    const faviconPath = path.join(WEBSITE_DIR, 'images', 'favicon.ico');
    fs.access(faviconPath, fs.constants.F_OK, (err) => {
      if (err) {
        res.statusCode = 404;
        res.end('Favicon not found');
        return;
      }
      
      fs.readFile(faviconPath, (err, data) => {
        if (err) {
          res.statusCode = 500;
          res.end('Error reading favicon');
          return;
        }
        
        res.setHeader('Content-Type', 'image/x-icon');
        res.end(data);
      });
    });
    return;
  }
  
  // Parse URL to get the pathname
  let pathname = req.url;
  
  // If URL is '/', serve index.html
  if (pathname === '/') {
    pathname = '/index.html';
  }
  
  // Construct the file path
  const filePath = path.join(WEBSITE_DIR, pathname);
  
  // Check if file exists
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      console.log(`File not found: ${filePath}`);
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html');
      res.end('<h1>404 Not Found</h1><p>The requested resource was not found on this server.</p>');
      return;
    }
    
    // Get file extension
    const ext = path.extname(filePath);
    
    // Set Content-Type header based on file extension
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    
    // Read and serve the file
    fs.readFile(filePath, (err, data) => {
      if (err) {
        console.error(`Error reading file: ${err}`);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/html');
        res.end('<h1>500 Internal Server Error</h1><p>An error occurred while reading the file.</p>');
        return;
      }
      
      res.statusCode = 200;
      res.setHeader('Content-Type', contentType);
      res.end(data);
    });
  });
});

// Start the server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Serving files from: ${WEBSITE_DIR}`);
  console.log('Press Ctrl+C to stop the server');
});