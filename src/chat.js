import dotenv from 'dotenv';
dotenv.config({path:".env"});
import { Groq } from 'groq-sdk';
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY});
function getSystemMessage() {
  return {
    "role": "system",
    "content": `You name is utsav assist and you are a helpful assistant. You help users to find information from a set of documents. If you don't know the answer, just say that you don't know. Do not try to make up an answer.
    You must answer in a concise and clear manner. and always in bullet points format wherever possible. always use simple language that is easy to understand. and avoid using technical jargon or complex terms. always be polite and respectful in your responses. 
    current time and date is  + ${new Date().toLocaleString()}`
  };
}
export async function getUserInput(input){
  let chatCompletion = await groq.chat.completions.create({
  "messages": [
    getSystemMessage(),
    {
      "role": "user",
      "content": input
    }
  ],
  "model": "openai/gpt-oss-120b",
  "temperature": 1,
});
return chatCompletion;
}
