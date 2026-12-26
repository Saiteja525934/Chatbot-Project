import { useState }from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';

export function ChatInput({chatMessages, setChatMessages}){
    const [inputText, setInputText] = useState('')

    function saveInputChange(event){
        setInputText(event.target.value);
    }

    function sendMessage(){
        const newChatMessages = [
            ...chatMessages,
            {
                id: crypto.randomUUID(),
                message: inputText,
                sender: 'user',
            }
        ]
        setChatMessages(newChatMessages);

        const response  = Chatbot.getResponse(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                id: crypto.randomUUID(),
                message: response,
                sender: 'robot',
            }
        ]);
        setInputText('');
    }
    return(
        <>
            <main id="mainBody">
                <div id="frame">
                    <div className="chat-input-container">
                        <input className="chat-input" placeholder="send a message to Chatbot"
                        onChange={saveInputChange}
                        value={inputText} />
                        <button className="send-button" onClick={sendMessage}>Send</button>
                    </div>
                </div>
            </main>
        </>
        );
}