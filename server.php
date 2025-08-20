<?php
// Set the document root to the current directory
$documentRoot = __DIR__;

// Get the requested URI
$requestUri = $_SERVER['REQUEST_URI'];

// Remove query string from the URI if present
if (($pos = strpos($requestUri, '?')) !== false) {
    $requestUri = substr($requestUri, 0, $pos);
}

// Normalize the path
$filePath = $documentRoot . $requestUri;

// Default to index.html if the path is a directory
if (is_dir($filePath)) {
    $filePath = rtrim($filePath, '/') . '/index.html';
}

// Check if the file exists
if (file_exists($filePath)) {
    // Get the file extension
    $extension = pathinfo($filePath, PATHINFO_EXTENSION);
    
    // Set the content type based on file extension
    switch ($extension) {
        case 'html':
            header('Content-Type: text/html');
            break;
        case 'css':
            header('Content-Type: text/css');
            break;
        case 'js':
            header('Content-Type: application/javascript');
            break;
        case 'json':
            header('Content-Type: application/json');
            break;
        case 'png':
            header('Content-Type: image/png');
            break;
        case 'jpg':
        case 'jpeg':
            header('Content-Type: image/jpeg');
            break;
        case 'gif':
            header('Content-Type: image/gif');
            break;
        case 'svg':
            header('Content-Type: image/svg+xml');
            break;
        case 'ico':
            header('Content-Type: image/x-icon');
            break;
        default:
            header('Content-Type: application/octet-stream');
    }
    
    // Output the file content
    readfile($filePath);
} else {
    // File not found
    header('HTTP/1.0 404 Not Found');
    echo '<h1>404 Not Found</h1>';
    echo '<p>The requested file "' . htmlspecialchars($requestUri) . '" was not found on this server.</p>';
}
?>