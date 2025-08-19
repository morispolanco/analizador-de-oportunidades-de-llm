import genAI from './geminiClient';

/**
 * Generates a text response based on user input.
 * @param {string} prompt - The user's input prompt.
 * @returns {Promise<string>} The generated text.
 */
export async function generateText(prompt) {
  try {
    const model = genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model?.generateContent(prompt);
    const response = await result?.response;
    return response?.text();
  } catch (error) {
    console.error('Error in text generation:', error);
    throw error;
  }
}

/**
 * Streams a text response chunk by chunk.
 * @param {string} prompt - The user's input prompt.
 * @param {Function} onChunk - Callback to handle each streamed chunk.
 */
export async function streamText(prompt, onChunk) {
  try {
    const model = genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model?.generateContentStream(prompt);

    for await (const chunk of result?.stream) {
      const text = chunk?.text();
      if (text) {
        onChunk(text);
      }
    }
  } catch (error) {
    console.error('Error in streaming text generation:', error);
    throw error;
  }
}

/**
 * Generates text based on a text prompt and an image.
 * @param {string} prompt - The text prompt.
 * @param {File} imageFile - The image file.
 * @returns {Promise<string>} The generated text.
 */
export async function generateTextFromImage(prompt, imageFile) {
  try {
    const model = genAI?.getGenerativeModel({ model: 'gemini-1.5-pro' });

    // Convert image file to base64
    const toBase64 = (file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = (error) => reject(error);
      });

    const imageBase64 = await toBase64(imageFile);
    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: imageFile?.type,
      },
    };

    const result = await model?.generateContent([prompt, imagePart]);
    const response = await result?.response;
    return response?.text();
  } catch (error) {
    console.error('Error in multimodal generation:', error);
    throw error;
  }
}

/**
 * Executes a chat with function calling.
 * @param {string} prompt - The user's input prompt.
 * @returns {Promise<object>} Function call details or text response.
 */
export async function executeFunctionCalling(prompt) {
  const tools = [
    {
      functionDeclarations: [
        {
          name: 'analyze_website_performance',
          description: 'Analyze website performance and provide optimization recommendations.',
          parameters: {
            type: 'object',
            properties: {
              url: { type: 'string' },
              analysisType: { type: 'string' },
            },
            required: ['url', 'analysisType'],
          },
        },
        {
          name: 'generate_seo_recommendations',
          description: 'Generate SEO recommendations for a website.',
          parameters: {
            type: 'object',
            properties: {
              domain: { type: 'string' },
              targetKeywords: { type: 'array', items: { type: 'string' } },
            },
            required: ['domain'],
          },
        },
      ],
    },
  ];

  try {
    const model = genAI?.getGenerativeModel({
      model: 'gemini-1.5-pro',
      tools,
    });

    const result = await model?.generateContent(prompt);
    const response = await result?.response;
    const content = response?.candidates?.[0]?.content;

    if (content?.parts?.[0]?.functionCall) {
      const { name, args } = content?.parts?.[0]?.functionCall;
      return { functionName: name, arguments: args };
    }

    return { content: content?.parts?.[0]?.text };
  } catch (error) {
    console.error('Error in function calling:', error);
    throw error;
  }
}

/**
 * Generates and executes Python code to solve a task.
 * @param {string} prompt - The task description (e.g., "Plot a sine wave").
 * @returns {Promise<string>} The execution result or output.
 */
export async function executeCode(prompt) {
  try {
    const model = genAI?.getGenerativeModel({
      model: 'gemini-1.5-pro',
      tools: [{ codeExecution: {} }],
    });

    const result = await model?.generateContent(prompt);
    const response = await result?.response;
    return response?.text();
  } catch (error) {
    console.error('Error in code execution:', error);
    throw error;
  }
}

/**
 * Generates a grounded response using Google Search.
 * @param {string} prompt - The user's input prompt.
 * @returns {Promise<string>} The grounded text response.
 */
export async function generateGroundedResponse(prompt) {
  try {
    const model = genAI?.getGenerativeModel({
      model: 'gemini-1.5-pro',
      tools: [{ googleSearchRetrieval: {} }],
    });

    const result = await model?.generateContent(prompt);
    const response = await result?.response;
    return response?.text();
  } catch (error) {
    console.error('Error in grounded generation:', error);
    throw error;
  }
}

/**
 * Manages a chat session with history.
 * @param {string} prompt - The user's input prompt.
 * @param {Array} history - The chat history.
 * @returns {Promise<{response: string, updatedHistory: Array}>} The response and updated history.
 */
export async function chatWithHistory(prompt, history = []) {
  try {
    const model = genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const chat = model?.startChat({ history });

    const result = await chat?.sendMessage(prompt);
    const response = await result?.response;
    const text = response?.text();

    const updatedHistory = [
      ...history,
      { role: 'user', parts: [{ text: prompt }] },
      { role: 'model', parts: [{ text }] },
    ];

    return { response: text, updatedHistory };
  } catch (error) {
    console.error('Error in chat session:', error);
    throw error;
  }
}

/**
 * Analyzes website content and generates optimization opportunities.
 * @param {string} websiteUrl - The website URL to analyze.
 * @param {string} content - The website content to analyze.
 * @returns {Promise<Array>} Array of optimization opportunities.
 */
export async function analyzeWebsiteOptimization(websiteUrl, content = '') {
  try {
    const prompt = `Analyze the following website and generate detailed optimization opportunities for LLM integration:

Website URL: ${websiteUrl}
Content: ${content}

Please provide analysis in the following structure:
1. Title of the optimization opportunity
2. Detailed description of the implementation
3. Confidence score (0-100)
4. Implementation difficulty (1-10)
5. Estimated cost in EUR
6. Process type (forms, faqs, content, navigation, search, etc.)
7. Technical architecture overview
8. Implementation steps
9. MVP timeline with milestones

Focus on opportunities where AI/LLM integration can provide significant value.`;

    const model = genAI?.getGenerativeModel({ model: 'gemini-1.5-pro' });
    const result = await model?.generateContent(prompt);
    const response = await result?.response;
    
    // Parse the response and structure it as opportunities
    const analysisText = response?.text();
    
    // For now, return the raw analysis - in production, you'd parse this into structured data
    return {
      rawAnalysis: analysisText,
      timestamp: new Date()?.toISOString(),
      websiteUrl
    };
  } catch (error) {
    console.error('Error in website optimization analysis:', error);
    throw error;
  }
}

/**
 * Generates project insights and recommendations using Gemini.
 * @param {Array} projects - Array of project data.
 * @returns {Promise<object>} Generated insights and recommendations.
 */
export async function generateProjectInsights(projects) {
  try {
    const prompt = `Analyze the following project data and provide insights and recommendations:

Projects data: ${JSON.stringify(projects, null, 2)}

Please provide:
1. Overall performance analysis
2. Patterns in successful projects
3. Areas for improvement
4. Recommendations for future projects
5. Risk assessment for current projects

Focus on actionable insights that can help improve project success rates.`;

    const model = genAI?.getGenerativeModel({ model: 'gemini-1.5-pro' });
    const result = await model?.generateContent(prompt);
    const response = await result?.response;
    
    return {
      insights: response?.text(),
      generatedAt: new Date()?.toISOString(),
      projectsAnalyzed: projects?.length || 0
    };
  } catch (error) {
    console.error('Error generating project insights:', error);
    throw error;
  }
}

/**
 * Generates system health recommendations based on current status.
 * @param {Array} systemHealth - Array of system health data.
 * @returns {Promise<object>} Generated recommendations.
 */
export async function generateSystemHealthRecommendations(systemHealth) {
  try {
    const prompt = `Analyze the following system health data and provide recommendations:

System Health Data: ${JSON.stringify(systemHealth, null, 2)}

Please provide:
1. Critical issues that need immediate attention
2. Performance optimization recommendations  
3. Preventive maintenance suggestions
4. Resource allocation recommendations
5. Monitoring improvements

Focus on maintaining system reliability and performance.`;

    const model = genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model?.generateContent(prompt);
    const response = await result?.response;
    
    return {
      recommendations: response?.text(),
      generatedAt: new Date()?.toISOString(),
      systemsAnalyzed: systemHealth?.length || 0
    };
  } catch (error) {
    console.error('Error generating system health recommendations:', error);
    throw error;
  }
}