import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Calls Google Gemini 2.0 Flash to generate headlines, SEO titles, meta descriptions,
 * summaries, key points, and tags in a strict JSON format.
 * 
 * @param {string} articleText - The body of the news article.
 * @param {string} apiKey - The Gemini API key (from env or user input).
 * @param {string} tone - The desired editorial tone preset ('standard', 'breaking', 'editorial', 'seo', 'creative').
 * @returns {Promise<object>} Parsed results from Gemini.
 */
export async function generateNewsroomAssets(articleText, apiKey, tone = 'standard') {
  if (!apiKey || apiKey.trim() === '') {
    throw new Error('API key is missing. Please configure VITE_GEMINI_API_KEY in your .env file or input it using the API Settings in the top-right corner.');
  }

  if (!articleText || articleText.trim().length < 50) {
    throw new Error('Article content is too short. Please provide an article of at least 50 characters to generate meaningful insights.');
  }

  // Initialize the SDK
  const genAI = new GoogleGenerativeAI(apiKey);
  
  // Use the requested gemini-2.0-flash model
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    generationConfig: {
      responseMimeType: 'application/json',
    }
  });

  // Map tone keys to readable descriptions for the prompt
  const toneDescriptions = {
    standard: 'Balanced, professional, traditional English news style. Objective and highly credible.',
    breaking: 'Urgent, dynamic, active-voice, immediate impact. Perfect for breaking news alerts.',
    editorial: 'Analytical, deep, authoritative, thought-provoking. Best for opinion, deep dives, and commentary.',
    seo: 'Highly search-optimized, focused on organic click-through rate (CTR), rich in keywords, query-answering.',
    creative: 'Narrative, curiosity-inducing, engaging, human-centric. Great for feature stories and social sharing.'
  };

  const selectedTone = toneDescriptions[tone] || toneDescriptions.standard;

  const prompt = `
You are a senior digital editor and expert search engine optimizer (SEO) at "Telangana Today", a premium English-language daily newspaper.
Your task is to analyze the provided news article and generate a highly professional set of digital publishing assets.

The desired tone/style guidelines for this generation are: "${selectedTone}".

Generate exactly:
1. Five (5) distinct news headlines matching the requested tone.
   - Categorize them into: "Punchy/Alert", "Informative/Standard", "Question/Curiosity", "Social Media Hook", and "Premium/Narrative".
2. Three (3) SEO-specific titles:
   - Aim for 50-60 characters (the ideal size to avoid Google truncation).
   - Rich in search value.
3. Three (3) Meta Descriptions:
   - Aim for 145-160 characters (Google's strict display window).
   - Actionable and engaging to increase Click-Through Rate (CTR).
4. One (1) Executive Article Summary:
   - 3-4 sentence paragraph summarizing the core news event.
5. Five (5) Core Key Points:
   - Bulleted highlights covering the critical facts (Who, What, Where, When, Why).
6. Eight (8) SEO Keywords/Tags:
   - Highly relevant topic, entity, and geographic tags.

You MUST respond strictly with a JSON object. Do not include markdown code block formatting in your actual response unless it is valid JSON. Ensure the JSON strictly matches the schema below:

{
  "headlines": [
    { "category": "Punchy/Alert", "text": "Headline text here" },
    { "category": "Informative/Standard", "text": "Headline text here" },
    { "category": "Question/Curiosity", "text": "Headline text here" },
    { "category": "Social Media Hook", "text": "Headline text here" },
    { "category": "Premium/Narrative", "text": "Headline text here" }
  ],
  "seoTitles": [
    "SEO Title option 1 (50-60 characters)",
    "SEO Title option 2 (50-60 characters)",
    "SEO Title option 3 (50-60 characters)"
  ],
  "metaDescriptions": [
    "Meta Description option 1 (145-160 characters)",
    "Meta Description option 2 (145-160 characters)",
    "Meta Description option 3 (145-160 characters)"
  ],
  "summary": "A high-fidelity editorial summary paragraph (3-4 sentences).",
  "keyPoints": [
    "Bullet fact 1",
    "Bullet fact 2",
    "Bullet fact 3",
    "Bullet fact 4",
    "Bullet fact 5"
  ],
  "keywords": [
    "keyword1",
    "keyword2",
    "keyword3",
    "keyword4",
    "keyword5",
    "keyword6",
    "keyword7",
    "keyword8"
  ]
}

Ensure all texts are high quality, publication-ready, and write strictly in professional English.

Article body:
"""
${articleText}
"""
`;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Safely parse JSON
    const parsedData = JSON.parse(responseText);
    
    // Quick structural validations
    if (!parsedData.headlines || !Array.isArray(parsedData.headlines)) {
      throw new Error("Invalid response format: 'headlines' array is missing.");
    }
    if (!parsedData.seoTitles || parsedData.seoTitles.length === 0) {
      throw new Error("Invalid response format: 'seoTitles' array is missing or empty.");
    }
    
    return parsedData;
  } catch (error) {
    console.error('Gemini Service API Error:', error);
    
    // Provide a detailed error message based on the type of failure
    if (error instanceof SyntaxError) {
      throw new Error('Failed to parse the AI model output. The model returned invalid JSON. Please try again.');
    }
    
    // Handle typical API key errors or blockings
    const lowerMessage = error.message ? error.message.toLowerCase() : '';
    if (lowerMessage.includes('api key') || lowerMessage.includes('api_key') || lowerMessage.includes('key not found')) {
      throw new Error('Invalid or unauthenticated API key. Please check your VITE_GEMINI_API_KEY in the .env file or Settings modal.');
    } else if (lowerMessage.includes('quota') || lowerMessage.includes('limit') || lowerMessage.includes('429')) {
      throw new Error('API Rate Limit or Quota Exceeded. Please wait a moment before trying again.');
    }
    
    throw error;
  }
}
