import RobotProfileImage from '../assets/chatbot_img.jpg';
import UserProfileImage from '../assets/contact_img.jpg';
import './ChatMessage.css';

export function ChatMessage({sender,message}) {
    return (
        <div className={sender=== 'user'?'chat-message-user':'chat-message-robot'}>
            {sender == 'robot' && (
                <img src={RobotProfileImage}
                className="chat-message-profile" />
            )}
            <div className="chat-message-text">
            {message}
            </div>
            {sender == 'user' && (<img src={UserProfileImage}
            className="chat-message-profile" />
            )}
        </div>   
    )
}