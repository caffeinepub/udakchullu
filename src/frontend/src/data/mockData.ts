import { Category } from "../backend";

export interface MockArticle {
  id: bigint;
  title: string;
  isBreaking: boolean;
  author: string;
  imageUrl: string;
  isFeatured: boolean;
  timestamp: bigint;
  excerpt: string;
  category: Category;
  videoDuration?: bigint;
  videoUrl?: string;
}

const now = BigInt(Date.now()) * BigInt(1_000_000);
const hoursAgo = (h: number) => now - BigInt(h) * BigInt(3_600_000_000_000);

export const mockArticles: MockArticle[] = [
  {
    id: BigInt(1),
    title:
      "Prime Minister Announces Major Infrastructure Development Plan for Kathmandu Valley",
    isBreaking: true,
    author: "Rajesh Sharma",
    imageUrl: "https://picsum.photos/seed/udak1/800/500",
    isFeatured: true,
    timestamp: hoursAgo(1),
    excerpt:
      "The government unveiled an ambitious Rs. 50 billion infrastructure plan aimed at modernizing roads, bridges, and public transport systems across the Kathmandu Valley over the next five years.",
    category: Category.Politics,
  },
  {
    id: BigInt(2),
    title:
      "Nepal Cricket Team Qualifies for Asia Cup After Stunning Victory Over UAE",
    isBreaking: false,
    author: "Sanjay Thapa",
    imageUrl: "https://picsum.photos/seed/udak2/800/500",
    isFeatured: true,
    timestamp: hoursAgo(2),
    excerpt:
      "Nepal's cricket team secured their place in the Asia Cup with a commanding 7-wicket victory over UAE in the qualifier finals held in Muscat, sending fans into celebration across the nation.",
    category: Category.Sports,
  },
  {
    id: BigInt(3),
    title:
      "Bollywood Star Confirmed as Brand Ambassador for Nepal Tourism Year 2026",
    isBreaking: false,
    author: "Priya Adhikari",
    imageUrl: "https://picsum.photos/seed/udak3/800/500",
    isFeatured: true,
    timestamp: hoursAgo(3),
    excerpt:
      "Nepal Tourism Board has partnered with a leading Bollywood star to promote Visit Nepal 2026, targeting over 2 million tourist arrivals with a comprehensive digital and traditional media campaign.",
    category: Category.Entertainment,
  },
  {
    id: BigInt(4),
    title:
      "Tech Startup Hub Kathmandu Records 300% Growth in IT Exports This Quarter",
    isBreaking: false,
    author: "Bikash Koirala",
    imageUrl: "https://picsum.photos/seed/udak4/800/500",
    isFeatured: false,
    timestamp: hoursAgo(4),
    excerpt:
      "Nepal's burgeoning IT sector has seen unprecedented growth with IT exports crossing Rs. 15 billion for the first time, driven by software development, outsourcing, and emerging AI companies.",
    category: Category.Technology,
  },
  {
    id: BigInt(5),
    title: "Parliament Passes Landmark Digital Privacy Bill Amid Heated Debate",
    isBreaking: false,
    author: "Meena Rai",
    imageUrl: "https://picsum.photos/seed/udak5/800/500",
    isFeatured: false,
    timestamp: hoursAgo(5),
    excerpt:
      "After three days of intense parliamentary debate, the Digital Privacy Protection Bill was passed with a majority vote, establishing robust data protection regulations for citizens and corporations alike.",
    category: Category.Politics,
  },
  {
    id: BigInt(6),
    title: "Opposition Leader Demands Emergency Session on Economic Crisis",
    isBreaking: true,
    author: "Anil Manandhar",
    imageUrl: "https://picsum.photos/seed/udak6/800/500",
    isFeatured: false,
    timestamp: hoursAgo(6),
    excerpt:
      "The main opposition party has formally demanded an emergency session of parliament to address the rising inflation and foreign exchange reserve depletion affecting ordinary Nepali citizens.",
    category: Category.Politics,
  },
  {
    id: BigInt(7),
    title: "Nepali Climber Sets New Speed Record on Annapurna South Summit",
    isBreaking: false,
    author: "Deepak Sherpa",
    imageUrl: "https://picsum.photos/seed/udak7/800/500",
    isFeatured: false,
    timestamp: hoursAgo(7),
    excerpt:
      "Young mountaineer Pasang Rinzin Sherpa has broken the speed record for the Annapurna South summit, completing the climb in just 4 hours 22 minutes, surpassing the previous record by 45 minutes.",
    category: Category.Sports,
  },
  {
    id: BigInt(8),
    title: "National Football League Championship Final Set for Dasain Weekend",
    isBreaking: false,
    author: "Suresh Gurung",
    imageUrl: "https://picsum.photos/seed/udak8/800/500",
    isFeatured: false,
    timestamp: hoursAgo(8),
    excerpt:
      "Two finalists have been confirmed for the ANFA A-Division League championship final which will be played at Dasarath Rangasala during the Dasain festival weekend, expected to draw record crowds.",
    category: Category.Sports,
  },
  {
    id: BigInt(9),
    title:
      "Nepali Film 'Madan Bhandari' Breaks Box Office Records in Opening Weekend",
    isBreaking: false,
    author: "Sangita Karki",
    imageUrl: "https://picsum.photos/seed/udak9/800/500",
    isFeatured: false,
    timestamp: hoursAgo(9),
    excerpt:
      "The biographical film about iconic political leader Madan Bhandari has smashed opening weekend records, earning over Rs. 8 crore in its first three days across 150 screens nationwide.",
    category: Category.Entertainment,
  },
  {
    id: BigInt(10),
    title:
      "Grammy-Winning Artist Announces Surprise Kathmandu Concert During Trekking Trip",
    isBreaking: false,
    author: "Anita Basnet",
    imageUrl: "https://picsum.photos/seed/udak10/800/500",
    isFeatured: false,
    timestamp: hoursAgo(10),
    excerpt:
      "International music sensation Ed Sherwood announced via social media that he will perform a one-night concert in Kathmandu during his Nepal trekking vacation, with tickets to go on sale this week.",
    category: Category.Entertainment,
  },
  {
    id: BigInt(11),
    title:
      "Nepal Telecom Launches 5G Service in Kathmandu, Pokhara and Chitwan",
    isBreaking: false,
    author: "Roshan Poudel",
    imageUrl: "https://picsum.photos/seed/udak11/800/500",
    isFeatured: false,
    timestamp: hoursAgo(11),
    excerpt:
      "Nepal Telecom officially launched commercial 5G services in three major cities today, promising download speeds up to 1 Gbps and setting the stage for wider nationwide rollout by end of 2026.",
    category: Category.Technology,
  },
  {
    id: BigInt(12),
    title:
      "AI-Powered Crop Disease Detection App Helps Thousands of Nepali Farmers",
    isBreaking: false,
    author: "Binita Joshi",
    imageUrl: "https://picsum.photos/seed/udak12/800/500",
    isFeatured: false,
    timestamp: hoursAgo(12),
    excerpt:
      "An innovative mobile application developed by a team of young Nepali engineers uses artificial intelligence to detect crop diseases in real time, already helping over 50,000 farmers across the Terai region.",
    category: Category.Technology,
  },
  {
    id: BigInt(13),
    title:
      "Live Report: Heavy Monsoon Floods Displace Thousands in Sudurpashchim Province",
    isBreaking: true,
    author: "Field Reporter",
    imageUrl: "https://picsum.photos/seed/udak13/800/500",
    isFeatured: false,
    timestamp: hoursAgo(0),
    excerpt:
      "Breaking coverage from Sudurpashchim as continuous monsoon rains cause severe flooding, with rescue operations underway for over 12,000 displaced residents.",
    category: Category.Video,
    videoDuration: BigInt(245),
    videoUrl: "https://example.com/video1",
  },
  {
    id: BigInt(14),
    title:
      "Exclusive Interview: Nepal's Finance Minister on Budget 2026 Priorities",
    isBreaking: false,
    author: "Udakchullu Team",
    imageUrl: "https://picsum.photos/seed/udak14/800/500",
    isFeatured: false,
    timestamp: hoursAgo(13),
    excerpt:
      "Finance Minister discusses key priorities for the upcoming budget including education reform, health infrastructure, and renewable energy investment in this exclusive sit-down interview.",
    category: Category.Video,
    videoDuration: BigInt(512),
    videoUrl: "https://example.com/video2",
  },
  {
    id: BigInt(15),
    title: "Special Report: The Tech Revolution Transforming Rural Nepal",
    isBreaking: false,
    author: "Documentary Team",
    imageUrl: "https://picsum.photos/seed/udak15/800/500",
    isFeatured: false,
    timestamp: hoursAgo(20),
    excerpt:
      "A deep dive into how mobile banking, telemedicine, and e-commerce platforms are changing lives in Nepal's most remote villages.",
    category: Category.Video,
    videoDuration: BigInt(728),
    videoUrl: "https://example.com/video3",
  },
  {
    id: BigInt(16),
    title: "Match Highlights: Nepal vs India Friendly Football Match",
    isBreaking: false,
    author: "Sports Desk",
    imageUrl: "https://picsum.photos/seed/udak16/800/500",
    isFeatured: false,
    timestamp: hoursAgo(24),
    excerpt:
      "Full highlights from the Nepal vs India international friendly football match played at Dasarath Stadium, where Nepal held India to a 1-1 draw in a thrilling contest.",
    category: Category.Video,
    videoDuration: BigInt(360),
    videoUrl: "https://example.com/video4",
  },
];

export const mockBreakingNews = mockArticles.filter((a) => a.isBreaking);
export const mockFeaturedArticles = mockArticles.filter((a) => a.isFeatured);
export const mockVideoNews = mockArticles.filter(
  (a) => a.category === Category.Video,
);
