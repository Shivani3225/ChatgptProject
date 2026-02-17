import axios from 'axios';

const { apiKey } = require('../constansts/dumm');

const client = axios.create({
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  },
});

const chatgptendpoint = 'https://api.openai.com/v1/chat/completions';
const imageendpoint = 'https://api.openai.com/v1/images/generations';

export const apicall = async (prompt, messages) => {
  try {
    const response = await client.post(chatgptendpoint, {
      model: 'gpt-3.5-turbo',
      messages: [
        ...messages,
        {
          role: 'user',
          content: prompt || 'Does this text contain any harmful or inappropriate content?',
        },
      ],
    });

    let content = response.data.choices[0].message.content;

    // simple intent check
    const isArt = content.toLowerCase();

    if (isArt.includes('yes')) {
      console.log('dalle api call');
      return dalleapicall(prompt, messages||[]);
      // imageendpoint call can go here
    } else {
      console.log('chatgpt api call');
        return chatgptapicall(prompt, messages||[]);
    }

    return response.data.choices[0].message;
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw error;
  }
}
const chatgptapicall=async(prompt,messages)=>{
  try {
    const response = await client.post(chatgptendpoint, {   
        model: 'gpt-3.5-turbo',
        messages});
        let answer=response.data.choices[0].message.content;
        messages.push({role:'assistant',content:answer.trim()});
    } catch (error) {
    console.log('Error calling OpenAI API:', error);
    return Promise.resolve({success:false,msg:error.message});
  }
}
const dalleapicall=async(prompt,messages)=>{
  try {
    const response = await client.post(dalleapiendpoint, {   
        prompt:prompt,
        n:1,
        size:'256x256'});
        let imageurl=response.data.data[0].url;
        messages.push({role:'assistant',content:imageurl.trim()});
        return Promise.resolve({success:true,msg:messages});
    } catch (error) {
    console.log('Error calling DALL·E API:', error);
    return Promise.resolve({success:false,msg:error.message});
  }}