import { 
  Users, 
  Layers, 
  Cpu, 
  Handshake, 
  Zap, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2,
  Info,
  Handshake as HandshakeIcon
} from 'lucide-react';

export type Status = 'AHEAD' | 'NEEDS IMPROVEMENT' | 'COMPETITIVE';

export interface BenchmarkMetric {
  metric: string;
  status: Status;
  minorScore: number;
  comp1Score: number;
  comp2Score: number;
  comp3Score: number;
}

export interface NewsItem {
  competitor: string;
  category: string;
  title: string;
  summary: string;
  time: string;
}

export interface Insight {
  type: 'success' | 'error' | 'info';
  text: string;
}

export interface Recommendation {
  id: string;
  title: string;
  text: string;
  iconName: 'integration' | 'talent' | 'ecosystem';
}

export interface BusinessUnitData {
  id: string;
  label: string;
  benchmarkTitle: string;
  metrics: BenchmarkMetric[];
  insights: Insight[];
  recommendations: Recommendation[];
  news: NewsItem[];
  aiRecommendation: string;
}

export const DASHBOARD_DATA: Record<string, BusinessUnitData> = {
  hotel: {
    id: 'hotel',
    label: 'Minor Hotel',
    benchmarkTitle: 'HOTEL BENCHMARK',
    metrics: [
      { metric: 'People', status: 'AHEAD', minorScore: 91, comp1Score: 82, comp2Score: 85, comp3Score: 79 },
      { metric: 'Applications Integration', status: 'NEEDS IMPROVEMENT', minorScore: 44, comp1Score: 56, comp2Score: 62, comp3Score: 80 },
      { metric: 'Tech Stacks', status: 'AHEAD', minorScore: 82, comp1Score: 72, comp2Score: 68, comp3Score: 76 },
      { metric: 'Ecosystem & Partnership', status: 'COMPETITIVE', minorScore: 72, comp1Score: 74, comp2Score: 70, comp3Score: 72 },
    ],
    insights: [
      { type: 'success', text: 'Leading status in People (91%) and Tech Stacks (82%) demonstrates strong internal AI foundations compared to top competitors.' },
      { type: 'error', text: "Applications Integration score (44%) indicates a critical 'Needs Improvement' status, currently trailing all measured competitors." },
      { type: 'info', text: 'Competitive positioning (72%) in Ecosystem & Partnership shows parity with Competitor 3, but trails market leaders Competitor 1 and 2.' },
    ],
    recommendations: [
      { id: '1', title: 'Integration Optimization', text: "Prioritize resolving 'Needs Improvement' status in Applications Integration to unify data silos across hotel operations.", iconName: 'integration' },
      { id: '2', title: 'Talent Deployment', text: "Leverage our 'Ahead' status in People by deploying key AI architects to lead the cross-departmental integration task force.", iconName: 'talent' },
      { id: '3', title: 'Ecosystem Expansion', text: "Accelerate partnership efforts to move from 'Competitive' to 'Ahead', matching the reach of top-tier competitors.", iconName: 'ecosystem' },
    ],
    news: [
      { competitor: 'Competitor 1', category: 'Tech Stacks', title: 'New LLM architecture announced specifically for Edge computing.', summary: 'Press Release: Focus on reducing latency by 40% for mobile deployment without losing accuracy parameters.', time: '2 hours ago' },
      { competitor: 'Competitor 2', category: 'Applications Integration', title: 'Agentic Workflows: The shift from Chat to Action-oriented AI.', summary: 'Industry Report: Analysts suggest 2026 will be the year of autonomous business agents across ERP systems.', time: 'Mar 12, 2026' },
      { competitor: 'Competitor 2', category: 'Market Update', title: 'Competitor 2 secures $200M funding for specialized healthcare AI.', summary: 'Financial Times: Round led by major VC firms aiming to disrupt the medical diagnostics space.', time: 'Mar 10, 2026' },
      { competitor: 'Competitor 3', category: 'Tech Trends', title: "Open source model 'Aurora' outperforms top proprietary models in coding tasks.", summary: 'Github Daily: Community response has been overwhelmingly positive with 10k stars in 24 hours.', time: 'Mar 08, 2026' },
      { competitor: 'Competitor 1', category: 'Ecosystem & Partnership', title: 'Energy consumption of AI data centers becomes a critical ESG metric.', summary: 'Reuters: New regulations in EU might force tech giants to report hourly efficiency ratings.', time: 'Mar 05, 2026' },
    ],
    aiRecommendation: "Competitor 1's Edge announcement poses a direct threat to our mobile strategy. Suggest priority review."
  },
  food: {
    id: 'food',
    label: 'Minor Food',
    benchmarkTitle: 'FOOD & BEVERAGE BENCHMARK',
    metrics: [
      { metric: 'Supply Chain AI', status: 'AHEAD', minorScore: 88, comp1Score: 75, comp2Score: 80, comp3Score: 70 },
      { metric: 'Customer Personalization', status: 'COMPETITIVE', minorScore: 65, comp1Score: 68, comp2Score: 62, comp3Score: 70 },
      { metric: 'Kitchen Automation', status: 'NEEDS IMPROVEMENT', minorScore: 35, comp1Score: 50, comp2Score: 55, comp3Score: 45 },
      { metric: 'Delivery Logistics', status: 'AHEAD', minorScore: 92, comp1Score: 85, comp2Score: 88, comp3Score: 82 },
    ],
    insights: [
      { type: 'success', text: 'Minor Food leads in Delivery Logistics (92%) due to the new AI routing engine deployed in Q1.' },
      { type: 'error', text: 'Kitchen Automation (35%) is significantly behind Competitor 2, impacting peak-hour efficiency.' },
      { type: 'info', text: 'Customer Personalization is reaching parity with market leaders, but requires more granular data integration.' },
    ],
    recommendations: [
      { id: '1', title: 'Automation Pilot', text: 'Launch a pilot for AI-driven automated cooking stations in high-volume urban outlets.', iconName: 'integration' },
      { id: '2', title: 'Loyalty AI', text: 'Integrate predictive ordering into the loyalty app to increase average check value by 15%.', iconName: 'talent' },
      { id: '3', title: 'Vendor Sync', text: 'Extend AI supply chain visibility to tier-2 suppliers to reduce waste by 8%.', iconName: 'ecosystem' },
    ],
    news: [
      { competitor: 'Competitor 2', category: 'Kitchen Tech', title: 'Competitor 2 rolls out fully automated burger assembly in 50 locations.', summary: 'TechCrunch: The system reduces labor costs by 30% while maintaining consistent quality.', time: '5 hours ago' },
      { competitor: 'Competitor 3', category: 'Sustainability', title: 'Competitor 3 achieves zero-waste goal using AI demand forecasting.', summary: 'Food Dive: AI-driven inventory management reduced perishable waste to near zero.', time: 'Mar 14, 2026' },
      { competitor: 'Competitor 1', category: 'Delivery', title: 'Competitor 1 partners with drone startup for rapid urban delivery.', summary: 'Press Release: Aiming for 10-minute delivery window in congested city centers.', time: 'Mar 11, 2026' },
    ],
    aiRecommendation: "Competitor 2's automation rollout is gaining traction. We should accelerate our 'Kitchen AI' initiative to maintain margin competitiveness."
  },
  lifestyle: {
    id: 'lifestyle',
    label: 'Minor Lifestyle',
    benchmarkTitle: 'LIFESTYLE & RETAIL BENCHMARK',
    metrics: [
      { metric: 'Inventory AI', status: 'COMPETITIVE', minorScore: 78, comp1Score: 82, comp2Score: 75, comp3Score: 78 },
      { metric: 'Virtual Try-on', status: 'AHEAD', minorScore: 95, comp1Score: 70, comp2Score: 65, comp3Score: 80 },
      { metric: 'Trend Forecasting', status: 'AHEAD', minorScore: 89, comp1Score: 80, comp2Score: 78, comp3Score: 85 },
      { metric: 'Omnichannel Sync', status: 'NEEDS IMPROVEMENT', minorScore: 52, comp1Score: 75, comp2Score: 80, comp3Score: 68 },
    ],
    insights: [
      { type: 'success', text: "Minor Lifestyle's Virtual Try-on (95%) is the gold standard in the industry, driving 40% higher conversion." },
      { type: 'error', text: 'Omnichannel Sync (52%) lags behind, causing inventory discrepancies between online and physical stores.' },
      { type: 'info', text: 'Trend Forecasting accuracy has improved by 20% since the integration of social sentiment analysis.' },
    ],
    recommendations: [
      { id: '1', title: 'Unified Commerce', text: 'Implement a real-time AI inventory bridge between e-commerce and physical retail hubs.', iconName: 'integration' },
      { id: '2', title: 'Style Assistant', text: 'Deploy a generative AI personal shopper to enhance the premium customer experience.', iconName: 'talent' },
      { id: '3', title: 'Influencer AI', text: 'Use AI to identify micro-influencers with high alignment to emerging trend clusters.', iconName: 'ecosystem' },
    ],
    news: [
      { competitor: 'Competitor 2', category: 'Omnichannel', title: 'Competitor 2 launches "Buy Anywhere, Return Anywhere" AI-backed system.', summary: 'Retail Week: Seamless logistics handled by a new neural network backend.', time: '1 day ago' },
      { competitor: 'Competitor 1', category: 'Generative AI', title: 'Competitor 1 introduces AI-designed capsule collection.', summary: 'Vogue Business: Designs based on 10 years of historical sales data and current trends.', time: 'Mar 13, 2026' },
      { competitor: 'Competitor 3', category: 'Customer Experience', title: 'Competitor 3 opens AI-powered flagship store in Singapore.', summary: 'CNA: Features smart mirrors and automated checkout with zero wait time.', time: 'Mar 09, 2026' },
    ],
    aiRecommendation: "Our lead in Virtual Try-on is significant. We should leverage this data to feed our Trend Forecasting engine for even better predictive accuracy."
  }
};
