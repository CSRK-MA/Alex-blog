import { BlogPost, Category, Author } from '../types/blog';

export const author: Author = {
  name: "Alex Johnson",
  bio: "Digital nomad, tech enthusiast, and storyteller sharing insights about life, technology, and personal growth from around the world.",
  avatar: "https://images.pexels.com/photos/27788216/pexels-photo-27788216.jpeg?auto=compress&cs=tinysrgb&w=400",
  social: {
    twitter: "alexjohnson",
    linkedin: "alex-johnson-writer",
    instagram: "alexjohnsonblog",
    github: "alexjohnson"
  }
};
export const author2: Author = {
  name: "Alex Johnson",
  bio: "Digital nomad, tech enthusiast, and storyteller sharing insights about life, technology, and personal growth from around the world.",
  avatar: "https://images.pexels.com/photos/27788217/pexels-photo-27788217.jpeg?auto=compress&cs=tinysrgb&w=400",
  social: {
    twitter: "alexjohnson",
    linkedin: "alex-johnson-writer",
    instagram: "alexjohnsonblog",
    github: "alexjohnson"
  }
};
export const categories: Category[] = [
  {
    id: "tech",
    name: "Technology",
    description: "Latest trends in tech and innovation",
    color: "bg-blue-500",
    count: 12
  },
  {
    id: "travel",
    name: "Travel",
    description: "Adventures and experiences from around the world",
    color: "bg-green-500",
    count: 8
  },
  {
    id: "personal-growth",
    name: "Personal Growth",
    description: "Self-improvement and mindfulness",
    color: "bg-purple-500",
    count: 6
  },
  {
    id: "lifestyle",
    name: "Lifestyle",
    description: "Daily life and productivity tips",
    color: "bg-orange-500",
    count: 5
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Remote Work: Building Digital Communities",
    excerpt: "Exploring how remote work is reshaping not just where we work, but how we connect, collaborate, and build meaningful professional relationships in a digital-first world.",
    content: `# The Future of Remote Work: Building Digital Communities

The landscape of work has undergone a dramatic transformation in recent years. What started as a necessity during global disruptions has evolved into a fundamental shift in how we think about productivity, collaboration, and community building.

## The Evolution of Remote Work

Remote work isn't just about working from home anymore. It's about creating distributed teams that can operate seamlessly across time zones, cultures, and geographical boundaries. This shift has opened up unprecedented opportunities for both employers and employees.

### Key Benefits:
- **Global Talent Access**: Companies can hire the best talent regardless of location
- **Work-Life Balance**: Employees gain flexibility to design their ideal work environment
- **Cost Efficiency**: Reduced overhead costs for both parties
- **Environmental Impact**: Lower carbon footprint from reduced commuting

## Building Digital Communities

The challenge isn't just making remote work functional—it's making it fulfilling. Digital communities have become the backbone of successful remote organizations.

### Essential Elements:
1. **Clear Communication Channels**: Structured communication prevents information silos
2. **Virtual Social Spaces**: Informal interaction opportunities maintain team cohesion
3. **Collaborative Tools**: Technology that enables seamless project management
4. **Recognition Systems**: Digital ways to celebrate achievements and milestones

## The Road Ahead

As we move forward, the organizations that thrive will be those that master the art of digital community building. It's not just about the tools—it's about creating genuine connections in a distributed world.

Remote work has taught us that productivity isn't tied to a physical location, but community and culture can transcend geographical boundaries when intentionally cultivated.`,
    author: "Alex Johnson",
    publishDate: "2024-01-15",
    readingTime: 8,
    category: "tech",
    tags: ["remote work", "digital transformation", "productivity", "community"],
    featuredImage: "https://images.pexels.com/photos/4050418/pexels-photo-4050418.jpeg?auto=compress&cs=tinysrgb&w=800",
    likes: 124,
    featured: true
  },
  {
    id: "2",
    title: "Digital Minimalism: Finding Focus in a Noisy World",
    excerpt: "A practical guide to decluttering your digital life and reclaiming your attention in an age of constant connectivity and information overload.",
    content: `# Digital Minimalism: Finding Focus in a Noisy World

In our hyperconnected age, the average person checks their phone 96 times per day. We're constantly bombarded with notifications, updates, and the relentless stream of information that can leave us feeling overwhelmed and distracted.

## The Problem with Digital Overload

Our devices were designed to capture and hold our attention. Every notification, every red badge, every infinite scroll is engineered to keep us engaged. But at what cost?

### The Hidden Costs:
- **Fragmented Attention**: Constant switching between tasks reduces productivity
- **Decision Fatigue**: Too many choices lead to mental exhaustion
- **FOMO and Anxiety**: Fear of missing out creates chronic stress
- **Reduced Deep Work**: Inability to focus on meaningful tasks

## Principles of Digital Minimalism

Digital minimalism isn't about rejecting technology—it's about being intentional with it.

### Core Principles:
1. **Value-Based Selection**: Only use technology that serves your values
2. **Optimization Matters**: How you use technology is as important as what you use
3. **Intentionality**: Make conscious choices rather than defaulting to convenience

## Practical Implementation

### Start with a Digital Declutter:
- Conduct a 30-day break from optional technologies
- Explore meaningful activities during this break
- Reintroduce technologies based on clear value propositions

### Create Digital Boundaries:
- Designate phone-free zones and times
- Use single-purpose devices when possible
- Batch process communications rather than responding immediately

### Optimize for Deep Work:
- Turn off non-essential notifications
- Use website blockers during focused work sessions
- Create a distraction-free environment

## The Benefits

Those who embrace digital minimalism report:
- **Increased Focus**: Ability to engage in sustained, meaningful work
- **Better Relationships**: More present interactions with family and friends
- **Reduced Anxiety**: Less stress from constant connectivity
- **More Intentional Living**: Greater alignment between values and actions

Digital minimalism isn't about going back to the stone age—it's about moving forward more thoughtfully, using technology to enhance rather than detract from a meaningful life.`,
    author: "Alex Johnson",
    publishDate: "2024-01-10",
    readingTime: 6,
    category: "personal-growth",
    tags: ["minimalism", "productivity", "mindfulness", "technology"],
    featuredImage: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
    likes: 89,
    featured: true
  },
  {
    id: "3",
    title: "Hidden Gems of Southeast Asia: Off the Beaten Path Adventures",
    excerpt: "Discover breathtaking destinations in Southeast Asia that most tourists never see. From secluded beaches to ancient temples, these hidden gems offer authentic cultural experiences.",
    content: `# Hidden Gems of Southeast Asia: Off the Beaten Path Adventures

Southeast Asia is renowned for its popular destinations like Bangkok, Bali, and Singapore. But beyond these tourist hotspots lies a treasure trove of hidden gems waiting to be discovered.

## Why Venture Off the Beaten Path?

Exploring lesser-known destinations offers:
- **Authentic Cultural Experiences**: Interact with locals in their natural environment
- **Untouched Natural Beauty**: Pristine landscapes without crowds
- **Budget-Friendly Adventures**: Lower costs in non-touristy areas
- **Unique Stories**: Create memories that few others share

## Top Hidden Destinations

### 1. Koh Rong Sanloem, Cambodia
This pristine island offers crystal-clear waters and bioluminescent plankton. Unlike its party-oriented neighbor Koh Rong, Sanloem focuses on relaxation and natural beauty.

**Best For**: Digital detox, snorkeling, peaceful beach time
**When to Visit**: November to April

### 2. Flores Island, Indonesia
While most visitors flock to Bali, Flores offers volcanic landscapes, traditional villages, and the famous Kelimutu crater lakes that change colors.

**Best For**: Adventure hiking, cultural immersion, photography
**When to Visit**: April to September

### 3. Kampot Province, Cambodia
Known for its world-famous pepper, Kampot combines French colonial architecture with stunning riverside scenery and cave exploration.

**Best For**: Culinary experiences, river cruises, spelunking
**When to Visit**: November to March

### 4. Cat Ba Island, Vietnam
Part of Ha Long Bay but less crowded, Cat Ba offers limestone cliffs, pristine beaches, and the endangered Cat Ba langur.

**Best For**: Rock climbing, kayaking, wildlife spotting
**When to Visit**: October to December

## Travel Tips for Hidden Destinations

### Planning and Preparation:
- **Research Local Customs**: Respect cultural norms and traditions
- **Learn Basic Phrases**: Even simple greetings go a long way
- **Pack Appropriately**: Remote areas may lack amenities
- **Health Precautions**: Ensure vaccinations and medications are up to date

### Sustainable Travel Practices:
- **Support Local Communities**: Stay in locally-owned accommodations
- **Minimize Environmental Impact**: Leave no trace, respect wildlife
- **Cultural Sensitivity**: Dress appropriately and ask before photographing

### Getting There:
Many hidden gems require multiple transportation methods. Embrace the journey as part of the adventure:
- **Domestic Flights**: Connect to regional airports
- **Local Buses**: Affordable but plan for longer travel times
- **Boat Transfers**: Often necessary for island destinations
- **Motorbike Rentals**: Great for exploring at your own pace

## Making the Most of Your Adventure

### Connect with Locals:
- Stay in homestays or guesthouses
- Take cooking classes
- Participate in community activities
- Hire local guides

### Document Responsibly:
- Share your experiences to promote responsible tourism
- Highlight local businesses and communities
- Advocate for conservation efforts
- Inspire others to travel respectfully

## The Reward

Venturing off the beaten path in Southeast Asia rewards you with authentic experiences that mass tourism can't provide. These hidden gems offer a glimpse into the region's true character—warm hospitality, stunning natural beauty, and rich cultural heritage that remains largely untouched by commercialization.

Remember, the goal isn't to keep these places secret forever, but to visit them responsibly and help ensure they remain special for future generations.`,
    author: "Alex Johnson",
    publishDate: "2024-01-05",
    readingTime: 10,
    category: "travel",
    tags: ["southeast asia", "hidden gems", "adventure travel", "sustainable tourism"],
    featuredImage: "https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg?auto=compress&cs=tinysrgb&w=800",
    likes: 156
  },
  {
    id: "4",
    title: "The Art of Morning Routines: Designing Your Perfect Start",
    excerpt: "How to create a morning routine that energizes your day, boosts productivity, and aligns with your personal goals and lifestyle.",
    content: `# The Art of Morning Routines: Designing Your Perfect Start

The first hour of your day sets the tone for everything that follows. While there's no one-size-fits-all morning routine, there are principles that can help you design the perfect start to your day.

## Why Morning Routines Matter

A well-designed morning routine provides:
- **Sense of Control**: Starting the day intentionally rather than reactively
- **Reduced Decision Fatigue**: Automating morning choices preserves mental energy
- **Consistent Self-Care**: Built-in time for activities that matter to you
- **Momentum Building**: Early wins create positive energy for the day

## Core Components of Effective Routines

### 1. Wake Up Consistently
Your circadian rhythm thrives on consistency. Choose a wake-up time that allows for your routine without rushing.

### 2. Hydration First
After 6-8 hours without water, your body needs hydration to function optimally. Start with a large glass of water.

### 3. Movement
Physical activity doesn't have to be intense. Options include:
- Light stretching or yoga
- A short walk
- Full workout
- Dance to favorite songs

### 4. Mindfulness Practice
Create mental clarity through:
- Meditation (even 5 minutes helps)
- Journaling
- Gratitude practice
- Deep breathing exercises

### 5. Nutrition
Fuel your body with:
- Balanced breakfast
- Healthy smoothie
- Or practice intermittent fasting mindfully

### 6. Personal Development
Invest in yourself through:
- Reading
- Podcasts
- Learning new skills
- Planning your day

## Customizing Your Routine

### Consider Your Chronotype
Are you naturally a morning person or night owl? Design accordingly:
- **Morning People**: Can handle more intensive routines
- **Night Owls**: Start simple and gradually build

### Account for Your Schedule
- **Busy Parents**: 15-minute routine focusing on essentials
- **Students**: Include review or planning time
- **Professionals**: Prepare mentally for the day ahead
- **Freelancers**: Create structure in an unstructured day

### Seasonal Adjustments
Adapt your routine to seasonal changes:
- **Summer**: Take advantage of early light
- **Winter**: Use light therapy or indoor activities
- **Busy Seasons**: Streamline to non-negotiables
- **Relaxed Periods**: Experiment with new elements

## Building Your Routine

### Start Small
Begin with just one or two elements:
- Week 1: Consistent wake-up time + hydration
- Week 2: Add 5-minute walk or stretching
- Week 3: Include brief mindfulness practice
- Week 4: Add personal development time

### Track and Adjust
Monitor what works:
- Energy levels throughout the day
- Mood and stress levels
- Productivity and focus
- Overall life satisfaction

### Common Pitfalls to Avoid
- **Too Ambitious**: Starting with a 2-hour routine rarely sticks
- **Too Rigid**: Allow flexibility for life's unpredictability
- **Comparison Trap**: Your routine should fit your life, not someone else's
- **All-or-Nothing**: Some routine is better than no routine

## Sample Routines

### The Minimalist (15 minutes):
- Wake up consistently
- Drink water
- 5-minute meditation
- Quick planning of day's priorities

### The Balanced (45 minutes):
- Wake up consistently
- Hydration and light breakfast
- 20-minute workout or yoga
- 10-minute journaling
- Review daily goals

### The Comprehensive (90 minutes):
- Consistent wake-up
- Meditation and journaling
- Full workout
- Nutritious breakfast
- Reading or learning
- Day planning and prioritization

## Making It Stick

### Environment Design
- Prepare the night before
- Remove barriers to desired behaviors
- Create cues and reminders
- Design your space to support your routine

### Mindset Shifts
- Focus on how you want to feel, not just what you want to do
- View it as self-care, not another obligation
- Start with "getting to" not "having to"
- Celebrate small wins

The perfect morning routine is the one you'll actually do consistently. Start small, be patient with yourself, and remember that the goal is progress, not perfection.`,
    author: "Alex Johnson",
    publishDate: "2023-12-28",
    readingTime: 7,
    category: "lifestyle",
    tags: ["morning routine", "productivity", "self-care", "habits"],
    featuredImage: "https://images.pexels.com/photos/3708525/pexels-photo-3708525.jpeg?auto=compress&cs=tinysrgb&w=800",
    likes: 203
  },
  {
    id: "5",
    title: "Building Sustainable Web Applications: A Developer's Guide",
    excerpt: "Learn how to create web applications that are not only performant and scalable, but also environmentally conscious and sustainable for the long term.",
    content: `# Building Sustainable Web Applications: A Developer's Guide

As developers, we have a responsibility to create applications that are not only functional and user-friendly, but also sustainable. The internet's carbon footprint is growing rapidly, and we can make a difference through conscious development choices.

## The Environmental Impact of Web Development

### Digital Carbon Footprint
- **Data Centers**: Account for 1% of global electricity consumption
- **Network Infrastructure**: Energy required to transfer data
- **End-User Devices**: Power consumption during usage
- **Development Process**: Energy used during building and deployment

### Web Performance = Environmental Performance
Faster websites use less energy:
- Reduced server processing time
- Less data transferred over networks
- Lower battery consumption on devices
- Decreased cooling requirements in data centers

## Sustainable Development Principles

### 1. Performance Optimization
Every performance improvement reduces energy consumption:

#### Frontend Optimization:
- **Code Splitting**: Load only necessary JavaScript
- **Image Optimization**: Use modern formats (WebP, AVIF)
- **Lazy Loading**: Load content when needed
- **Efficient CSS**: Remove unused styles, use CSS Grid/Flexbox

#### Backend Optimization:
- **Database Indexing**: Faster query execution
- **Caching Strategies**: Reduce repeated calculations
- **API Efficiency**: Minimize data over-fetching
- **Server-Side Rendering**: When appropriate

### 2. Green Hosting Choices
Choose hosting providers that:
- Use renewable energy sources
- Have carbon offset programs
- Implement efficient cooling systems
- Optimize server utilization

#### Recommended Green Hosts:
- **Netlify**: 100% renewable energy
- **Vercel**: Carbon-neutral infrastructure
- **DigitalOcean**: Renewable energy initiatives
- **AWS**: Committed to 100% renewable energy by 2025

### 3. Sustainable Design Patterns

#### Minimalist Design:
- Clean, focused interfaces
- Reduced visual complexity
- Efficient use of colors and effects
- Meaningful white space

#### Progressive Enhancement:
- Core functionality works without JavaScript
- Enhanced experience for capable devices
- Graceful degradation for older browsers

#### Efficient Data Architecture:
- Normalize database structures
- Implement proper caching
- Use CDNs for static assets
- Optimize API endpoints

## Practical Implementation Strategies

### Bundle Analysis and Optimization
Regular auditing of your application bundles:

\`\`\`bash
  }
]
# Analyze bundle size
npm install --save-dev webpack-bundle-analyzer
npx webpack-bundle-analyzer build/static/js/*.js
\`\`\`

### Image Optimization Workflow:
1. **Choose the Right Format**: WebP for photos, SVG for icons
2. **Responsive Images**: Multiple sizes for different viewports
3. **Compression**: Balance quality and file size
4. **Lazy Loading**: Implement intersection observer

### Database Efficiency:
- **Query Optimization**: Use indexes and avoid N+1 queries
- **Data Compression**: Gzip responses
- **Connection Pooling**: Efficient database connections
- **Pagination**: Limit data transfer

### Monitoring and Measurement

#### Performance Metrics:
- **Core Web Vitals**: LCP, FID, CLS
- **Time to First Byte**: Server response time
- **Bundle Size**: JavaScript and CSS payload
- **Energy Consumption**: Tools like Green Web Foundation

#### Sustainable Metrics:
- **Carbon Footprint**: Use tools like Website Carbon Calculator
- **Data Transfer**: Monitor bandwidth usage
- **Server Efficiency**: CPU and memory utilization
- **User Experience**: Accessibility and usability scores

## Tools and Resources

### Development Tools:
- **Lighthouse**: Performance auditing
- **WebPageTest**: Detailed performance analysis
- **bundlephobia**: NPM package impact analysis
- **EcoGrader**: Sustainability assessment

### Monitoring Services:
- **SpeedCurve**: Continuous performance monitoring
- **Pingdom**: Uptime and performance tracking
- **GTmetrix**: Performance insights
- **Carbon Trust**: Carbon footprint calculation

### Educational Resources:
- **Sustainable Web Design**: Tom Greenwood's comprehensive guide
- **Green Web Foundation**: Research and tools
- **Smashing Magazine**: Sustainable web articles
- **A11y Project**: Accessibility guidelines

## Building a Sustainable Development Culture

### Team Practices:
- **Performance Budgets**: Set limits for bundle sizes
- **Regular Audits**: Monthly performance reviews
- **Sustainable Design Reviews**: Consider environmental impact
- **Education**: Keep team updated on best practices

### Client Communication:
- Educate clients about sustainable choices
- Include sustainability in project proposals
- Show ROI of performance improvements
- Highlight competitive advantages

## The Business Case for Sustainability

### Performance Benefits:
- **Better SEO**: Search engines favor fast sites
- **Higher Conversion**: 1-second delay = 7% conversion loss
- **Reduced Costs**: Lower hosting and infrastructure expenses
- **Improved UX**: Better user satisfaction and retention

### Brand Benefits:
- **Corporate Responsibility**: Align with sustainability values
- **Future-Proofing**: Prepare for environmental regulations
- **Talent Attraction**: Appeal to environmentally conscious developers
- **Market Differentiation**: Stand out with sustainable practices

## Looking Forward

Sustainable web development isn't just about reducing carbon footprint—it's about creating better experiences for everyone. Fast, efficient websites work better on slower networks, older devices, and in areas with limited internet infrastructure.

As developers, we have the power to make the web more sustainable, one application at a time. The choices we make today will impact the digital world for years to come.

Start small: optimize images, reduce bundle sizes, choose green hosting. Every improvement matters, and collectively, we can make a significant impact on the sustainability of the web.`,
    author: "Alex Johnson",
    publishDate: "2023-12-20",
    readingTime: 12,
    category: "tech",
    tags: ["sustainability", "web development", "performance", "environment"],
    featuredImage: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800",
    likes: 78
  }
];

// Helper function to get posts by category
export const getPostsByCategory = (categoryId: string): BlogPost[] => {
  return blogPosts.filter(post => post.category === categoryId);
};

// Helper function to get featured posts
export const getFeaturedPosts = (): BlogPost[] => {
  return blogPosts.filter(post => post.featured);
};

// Helper function to search posts
export const searchPosts = (query: string): BlogPost[] => {
  const lowercaseQuery = query.toLowerCase();
  return blogPosts.filter(post => 
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    post.content.toLowerCase().includes(lowercaseQuery)
  );
};

// Helper function to get related posts
export const getRelatedPosts = (currentPostId: string, limit: number = 3): BlogPost[] => {
  const currentPost = blogPosts.find(post => post.id === currentPostId);
  if (!currentPost) return [];

  return blogPosts
    .filter(post => 
      post.id !== currentPostId && 
      (post.category === currentPost.category || 
       post.tags.some(tag => currentPost.tags.includes(tag)))
    )
    .slice(0, limit);
};