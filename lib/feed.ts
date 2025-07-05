import { Feed } from 'feed';

export async function generateRssFeed() {
  const feed = new Feed({
    title: 'Krishnpal Singh Chouhan',
    description: 'Engineering Manager & Full Stack AI System Design Expert',
    id: 'https://krishnpal.com/',
    link: 'https://krishnpal.com/',
    language: 'en',
    image: 'https://krishnpal.com/images/krishnpal-profile.jpg',
    favicon: 'https://krishnpal.com/favicon.ico',
    copyright: `All rights reserved ${new Date().getFullYear()}, Krishnpal Singh Chouhan`,
    author: {
      name: 'Krishnpal Singh Chouhan',
      email: 'krishnpalchouhan@gmail.com',
      link: 'https://krishnpal.com'
    }
  });

  // You can add your blog posts or updates here
  // Example:
  // feed.addItem({
  //   title: 'Latest Project: AI-Driven Development Workflow',
  //   id: 'https://krishnpal.com/blog/ai-driven-development',
  //   link: 'https://krishnpal.com/blog/ai-driven-development',
  //   description: 'How I implemented AI-driven development workflows at Roche',
  //   content: '...',
  //   date: new Date()
  // });

  return feed.rss2();
}
