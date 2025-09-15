import { useState } from "react";
import {Chatbot} from 'supersimpledev';
import "./ChatInput.css"
function ChatInput({chatMessages, setChatMessages}){
            const [inputText, setInputText] = useState('');
            function saveInputText(event){
                //event.target = element that we type in 
                //event.target.value = value for the input fiedl
                setInputText(event.target.value);
            }

            function keySubmission(event){
                if(event.key === 'Enter')
                    sendMessage();
                else if(event.key === 'Escape')
                    setInputText('');
            }

            async function sendMessage(){
                const newChatMessages = [
                    ...chatMessages,
                    {
                        message: inputText,
                        sender: 'user',
                    }
                ];

                const response = await Chatbot.getResponseAsync(inputText);
                setChatMessages([
                    ...newChatMessages,
                    {
                        message: response,
                        sender: 'robot',
                    }
                ]);
                console.log(response);
                setInputText('');

            }
            return (
                <div className="chat-input-container">
                    <input 
                        placeholder="Send message to ChatBot" 
                        size="30"
                        onChange={saveInputText}
                        onKeyDown={keySubmission}
                        value={inputText}
                        className="chat-input"
                    />
                    <button className="send-button"onClick={sendMessage}>Send</button>
                </div>
            );
}

export default ChatInput;