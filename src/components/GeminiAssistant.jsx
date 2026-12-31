import React, { useState } from 'react';
import { geminiModel } from '../firebase';


const GeminiAssistant = ({ products }) => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const askGemini = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setResponse('Thinking...');

    try {
      const context = `You are a shop inventory assistant. Here is the current stock data in JSON format: ${JSON.stringify(products)}. 
      Answer the shopkeeper's question based on this data. If they ask about low stock, trends, or what to order, provide helpful advice.`;
      
      const result = await geminiModel.generateContent(`${context}\n\nShopkeeper: ${question}`);
      setResponse(result.response.text());
    } catch (error) {
      console.error("Gemini Error:", error);
      setResponse("Sorry, I encountered an error while processing your request.");
    } finally {
      setLoading(false);
      setQuestion('');
    }
  };

  return (
    <div className="gemini-assistant">
      <h3>AI Inventory Assistant</h3>
      <div className="chat-box">
        {response && <div className="response-area">{response}</div>}
      </div>
      <form onSubmit={askGemini}>
        <input 
          type="text" 
          placeholder="Ask about your stock (e.g., 'What items are low?')" 
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? '...' : 'Ask'}
        </button>
      </form>
    </div>
  );
};

export default GeminiAssistant;
