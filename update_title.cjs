const fs = require('fs');
const blogs = JSON.parse(fs.readFileSync('src/data/blog-posts.json'));
blogs[0].title = 'The Pain Paradox: Why Your MRI Says "Normal" But You Still Hurt';
fs.writeFileSync('src/data/blog-posts.json', JSON.stringify(blogs, null, 2));
console.log('Updated title for blog 0');
