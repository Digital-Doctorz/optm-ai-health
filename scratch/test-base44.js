
import { base44 } from './src/api/base44Client.js';

async function testBase44() {
  try {
    console.log('Testing Base44 InvokeLLM...');
    const response = await base44.integrations.Core.InvokeLLM({
      prompt: 'Write a short (50 words) medical explanation of why joint pain increases in high humidity.',
      model: 'gpt-4o'
    });
    console.log('Response:', response.text);
  } catch (error) {
    console.error('Error:', error);
  }
}

testBase44();
