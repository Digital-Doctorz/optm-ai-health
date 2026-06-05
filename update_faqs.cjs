const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'data', 'blog-posts.json');
const blogs = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const blogId = "how-long-term-pain-affects-mental-health";
const blogIndex = blogs.findIndex(b => b.id === blogId);

if (blogIndex !== -1) {
  blogs[blogIndex].faqs = [
    {
      "question": "What is considered long-term or chronic pain?",
      "answer": "Long-term or chronic pain persists for more than three months beyond typical healing times. It can affect joints, muscles, or nerves and profoundly disrupt your daily life. At OPTM Health Care, we use advanced AI-powered diagnosis to pinpoint the root cause of your chronic pain, allowing us to treat conditions like osteoarthritis and cervical spondylosis without relying on temporary fixes."
    },
    {
      "question": "How does chronic pain affect your mental health and well-being?",
      "answer": "Living with continuous pain significantly increases the risk of anxiety, depression, and chronic stress. Pain affects the brain's neurotransmitters, leading to emotional exhaustion and sleep disorders. Our holistic approach at OPTM Health Care not only focuses on physical rehabilitation through our proprietary phytotherapy but also helps restore your emotional balance by offering true, long-lasting pain relief."
    },
    {
      "question": "Can treating my joint pain naturally improve my depression and anxiety?",
      "answer": "Absolutely. Allexviating physical pain naturally removes a massive burden from your nervous system, which in turn reduces stress and anxiety. By avoiding invasive surgeries and using OPTM Health Care's clinically proven natural topical treatments, patients often report a dramatic improvement in their mood, sleep quality, and overall mental health."
    },
    {
      "question": "Why is it important to seek professional help for chronic back or knee pain early?",
      "answer": "Early intervention prevents structural damage from worsening and stops the cycle of chronic pain before it severely impacts your mental health. At OPTM Health Care, our unique Bio-Musculo Index provides a precise assessment of your muscular and skeletal health, ensuring that your customized treatment plan stops degeneration early and promotes natural cartilage repair."
    },
    {
      "question": "How does OPTM Health Care's treatment differ from standard pain management?",
      "answer": "Traditional pain management often relies on oral painkillers that only mask symptoms and can cause side effects. OPTM Health Care is renowned for its revolutionary, non-surgical phytotherapy. Our plant-based topical medicines are absorbed directly into the affected areas, reducing inflammation, regenerating tissues naturally, and improving your quality of life without invasive procedures."
    }
  ];

  fs.writeFileSync(filePath, JSON.stringify(blogs, null, 2));
  console.log('FAQs for the mental health blog post successfully updated with SEO optimization and OPTM Healthcare benefits.');
} else {
  console.log('Blog post not found.');
}
