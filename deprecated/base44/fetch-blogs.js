import { createClient } from '@base44/sdk';
import fs from 'fs';
import path from 'path';

// Read from the environment — never hardcode a key here.
//   set BASE44_API_KEY=...   (or add it to .env, which is gitignored)
const API_KEY = process.env.BASE44_API_KEY;
if (!API_KEY) {
  console.error('BASE44_API_KEY is not set — this script is deprecated and only kept for reference.');
  process.exit(1);
}
const BASE_URL = 'https://base44.app';
const APP_ID = 'optm-healthcare';

async function fetchBlogs() {
  const base44 = createClient({
    appId: APP_ID,
    baseUrl: BASE_URL,
    apiKey: API_KEY,
  });

  console.log(`Fetching blog posts for app: ${APP_ID}...`);
  try {
    const posts = await base44.entities.BlogPost.list('-publicationDate');
    console.log(`Successfully fetched ${posts.length} posts.`);
    
    const dataDir = path.join(process.cwd(), 'src', 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    const filePath = path.join(dataDir, 'blog-posts.json');
    fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));
    console.log(`Saved posts to ${filePath}`);
  } catch (error) {
    console.error('Error fetching blogs:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
      console.error('URL:', error.config.url);
    } else {
      console.error(error.message);
    }
  }
}

fetchBlogs();
