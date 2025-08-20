const https = require('https');
const fs = require('fs');
const path = require('path');

// Create images directory if it doesn't exist
const imagesDir = path.join(__dirname, 'website', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
  console.log(`Created directory: ${imagesDir}`);
}

// List of images to download with their URLs
const imagesToDownload = [
  {
    name: 'logo.png',
    url: 'https://via.placeholder.com/200x80/0B3D91/FFFFFF?text=Graben+Energy'
  },
  {
    name: 'favicon.ico',
    url: 'https://via.placeholder.com/32x32/0B3D91/FFFFFF?text=GE'
  },
  {
    name: 'hero-bg.jpg',
    url: 'https://images.unsplash.com/photo-1518544866330-3b71e71f4b5c?w=1200&h=600&fit=crop&crop=edges&q=80'
  },
  {
    name: 'about-image.jpg',
    url: 'https://images.unsplash.com/photo-1579847188804-2d57980561a9?w=600&h=400&fit=crop&crop=edges&q=80'
  },
  {
    name: 'about-company.jpg',
    url: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'about-hero.jpg',
    url: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=1200&h=400&fit=crop&crop=edges&q=80'
  },
  {
    name: 'contact-hero.jpg',
    url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&h=400&fit=crop&crop=edges&q=80'
  },
  {
    name: 'geological-hero.jpg',
    url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1200&h=400&fit=crop&crop=edges&q=80'
  },
  {
    name: 'geological-services.jpg',
    url: 'https://images.unsplash.com/photo-1582282577230-2c6e4e7d6f97?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'biostratigraphy.jpg',
    url: 'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'geotechnical.jpg',
    url: 'https://images.unsplash.com/photo-1581093057217-5186a5767c16?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'risk-management-hero.jpg',
    url: 'https://images.unsplash.com/photo-1581094795830-58a2d7a3e35e?w=1200&h=400&fit=crop&crop=edges&q=80'
  },
  {
    name: 'risk-management-services.jpg',
    url: 'https://images.unsplash.com/photo-1581092921461-7d65ca45ec1e?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'hsse-risk-management.jpg',
    url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'environmental-management.jpg',
    url: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'supply-chain.jpg',
    url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'supply-chain-hero.jpg',
    url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=400&fit=crop&crop=edges&q=80'
  },
  {
    name: 'supply-chain-management.jpg',
    url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'supply-chain-process.jpg',
    url: 'https://images.unsplash.com/photo-1581092160607-ee22731c9c8c?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'assurance-advisory.jpg',
    url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'manpower-training.jpg',
    url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop&crop=edges&q=80'
  },
  {
    name: 'team-member1.jpg',
    url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=faces&q=80'
  },
  {
    name: 'team-member2.jpg',
    url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=300&fit=crop&crop=faces&q=80'
  },
  {
    name: 'team-member3.jpg',
    url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=faces&q=80'
  },
  {
    name: 'team-member4.jpg',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=faces&q=80'
  }
];

// Function to download an image
function downloadImage(url, filePath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      // Handle redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        console.log(`Redirecting to: ${redirectUrl}`);
        downloadImage(redirectUrl, filePath)
          .then(resolve)
          .catch(reject);
        return;
      }
      
      // Check if the request was successful
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download image. Status code: ${response.statusCode}`));
        return;
      }
      
      // Create a write stream to save the image
      const fileStream = fs.createWriteStream(filePath);
      
      // Pipe the response to the file
      response.pipe(fileStream);
      
      // Handle errors during download
      response.on('error', (err) => {
        fs.unlink(filePath, () => {}); // Delete the file if there's an error
        reject(err);
      });
      
      // Resolve the promise when the download is complete
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
      
      // Handle errors during file writing
      fileStream.on('error', (err) => {
        fs.unlink(filePath, () => {}); // Delete the file if there's an error
        reject(err);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// Download all images
async function downloadAllImages() {
  console.log('Starting to download images...');
  
  for (const image of imagesToDownload) {
    const filePath = path.join(imagesDir, image.name);
    
    try {
      console.log(`Downloading ${image.name} from ${image.url}`);
      await downloadImage(image.url, filePath);
      console.log(`Successfully downloaded ${image.name}`);
    } catch (error) {
      console.error(`Error downloading ${image.name}: ${error.message}`);
    }
  }
  
  console.log('All downloads completed!');
}

// Start downloading images
downloadAllImages();