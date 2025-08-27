import { useState } from 'react'
import './App.css'
import ChatInput from './components/ChatInput'
import ChatResponse from './components/ChatResponse'
import { fetchChatResponse } from './service/api'

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleQuestionSubmit = async (question) => {
    setLoading(true);
    setResponse(null);
    try {
      const apiResponse = await fetchChatResponse(question);
      setResponse(apiResponse);
    }
    catch (error) {
      alert('Error fetching response. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      <div className='App'>
        <header className='bg-primary text-white text-center py-4'>
          {/* <button type="button" className="btn btn-primary">Primary</button> */}
          <h1>Gemini ChatBot</h1>
        </header>
        {/* Input */}
        <ChatInput onSubmit={handleQuestionSubmit} />
        {loading && <h4 className='text-center'>Loading...</h4>}
        <ChatResponse response={response} />
      </div>
    </>
  )
}

export default App
