import { useEffect } from "react";
import ChatMessage from "./ChatMessage";
import { useRef } from "react";

function ChatMessages({chatMessages}){
    const  chatMessagesRef = useRef(null);
        useEffect(() => {
            const containerElem = chatMessagesRef.current;
            if(containerElem){
                containerElem.scrollTop = containerElem.scrollHeight;
            }
        }, [chatMessages]);
            
      return (
        <div 
            className="chat-messages-container"
            ref={chatMessagesRef}>
            {chatMessages.map((value,index) => {
              return <ChatMessage message={value.message} sender={value.sender} key={index}/>
            })}
        </div>
      )
}

export default ChatMessages;