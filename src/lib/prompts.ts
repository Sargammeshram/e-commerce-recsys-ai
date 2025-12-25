
export interface PromptDefinition {
  id: string;
  title: string;
  description: string;
  template: string;
  inputs: Record<string, string>; // label for the input
  sampleData?: Record<string, string>;
}

export const PROMPTS: PromptDefinition[] = [
  {
    id: 'product-summary',
    title: 'Product Understanding',
    description: 'Summarize a product in 2–3 concise sentences focusing on value.',
    template: `You are an e-commerce product analyst.

Product details:
- Name: {{productName}}
- Category: {{category}}
- Price: {{price}}
- Key features: {{features}}
- Brand: {{brand}}

Task:
Summarize this product in 2–3 concise sentences focusing on its main value to users.
Avoid marketing fluff. Be factual and clear.`,
    inputs: {
      productName: 'Product Name',
      category: 'Category',
      price: 'Price',
      features: 'Key Features (comma separated)',
      brand: 'Brand',
    },
    sampleData: {
      productName: "Nike Air Zoom Pegasus 40",
      category: "Running Shoes",
      price: "$120",
      features: "Breathable mesh, Zoom Air cushioning, Lightweight",
      brand: "Nike"
    }
  },
  {
    id: 'user-behavior',
    title: 'User Behavior Interpretation',
    description: 'Converts raw behavior into human-understandable intent.',
    template: `You are analyzing user behavior on an e-commerce platform.

User activity:
- Viewed products: {{viewedProducts}}
- Added to cart: {{cartProducts}}
- Purchased products: {{purchasedProducts}}
- Categories frequently browsed: {{categories}}
- Price range preference: {{priceRange}}

Task:
Infer the user's preferences and intent in bullet points.
Focus on category interest, price sensitivity, and usage intent.
Do NOT recommend products yet.`,
    inputs: {
      viewedProducts: 'Viewed Products',
      cartProducts: 'Cart Products',
      purchasedProducts: 'Purchased Products',
      categories: 'Frequently Browsed Categories',
      priceRange: 'Price Range Preference',
    },
  },
  {
    id: 'recommendation-reasoning',
    title: 'Recommendation Reasoning',
    description: 'Explain why a specific product is a good recommendation for a user.',
    template: `You are an AI recommendation assistant.

User profile summary:
{{userSummary}}

Candidate product:
- Name: {{productName}}
- Category: {{category}}
- Price: {{price}}
- Features: {{features}}

Known recommendation signals:
- Similar users purchased this product: {{similarUsersSignal}}
- Matches user's browsing category: {{categoryMatch}}
- Matches user's price preference: {{priceMatch}}

Task:
Explain in 2–4 sentences why this product is a good recommendation for this user.
Be specific. Reference the user's behavior.
Do NOT mention algorithms or internal system details.`,
    inputs: {
      userSummary: 'User Profile Summary',
      productName: 'Candidate Product Name',
      category: 'Product Category',
      price: 'Price',
      features: 'Features',
      similarUsersSignal: 'Similar Users Signal (Yes/No/High)',
      categoryMatch: 'Category Match (Yes/No)',
      priceMatch: 'Price Match (Yes/No)',
    },
  },
  {
    id: 'why-this-product',
    title: '“Why This Product?” (User-Facing)',
    description: 'Friendly, transparent explanation for the end user.',
    template: `You are explaining a product recommendation to a user.

User behavior:
{{userBehavior}}

Recommended product:
{{productDetails}}

Task:
Write a friendly, short explanation (2–3 sentences) answering:
"Why am I seeing this product?"

Tone:
- Helpful
- Transparent
- Non-technical`,
    inputs: {
      userBehavior: 'User Behavior Summary',
      productDetails: 'Product Details',
    },
  },
  {
    id: 'top-n-summary',
    title: 'Top-N Recommendations Summary',
    description: 'Explain why a group of products was selected.',
    template: `You are an e-commerce assistant.

User interests:
{{userSummary}}

Recommended products:
{{productList}}

Task:
Write a short paragraph explaining why these products were selected as a group.
Mention common themes such as category interest, price range, or recent activity.`,
    inputs: {
      userSummary: 'User Interests',
      productList: 'List of Recommended Products',
    },
  },
  {
    id: 'cold-start',
    title: 'Cold-Start User',
    description: 'Recommendations for a new user with no history.',
    template: `You are helping recommend products to a new user with no past behavior.

Available context:
- Popular products: {{popularProducts}}
- Current trending categories: {{trendingCategories}}

Task:
Explain why these products are being shown to a new user.
Focus on popularity, ratings, and general usefulness.
Keep it reassuring and simple.`,
    inputs: {
      popularProducts: 'Popular Products list',
      trendingCategories: 'Trending Categories',
    },
  },
  {
    id: 'admin-explanation',
    title: 'Admin / Debug Explanation',
    description: 'Technical explanation for internal debugging.',
    template: `You are explaining a recommendation system decision to a developer.

User data:
{{userData}}

Recommendation result:
{{recommendationData}}

Task:
Explain clearly how the user's behavior led to this recommendation.
Use structured bullet points.
This explanation is for internal debugging, not end users.`,
    inputs: {
      userData: 'User Data JSON/Text',
      recommendationData: 'Recommendation Result JSON/Text',
    },
  },
  {
    id: 'fallback-explanation',
    title: 'Error / Fallback Explanation',
    description: 'Explanation when data is partial or missing.',
    template: `You are an e-commerce assistant.

Some user data is missing or incomplete.

Available information:
{{availableData}}

Task:
Provide a reasonable and honest explanation for why this product is recommended.
Do not mention missing data explicitly.`,
    inputs: {
      availableData: 'Available Information',
    },
  },
];

export function interpolatePrompt(template: string, values: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] || `{{${key}}}`);
}
