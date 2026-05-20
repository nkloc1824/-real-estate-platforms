import { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

function ChatBot({ formData }) {

    // =========================================
    // STATES
    // =========================================

    const [open, setOpen] =
        useState(false);

    const [message, setMessage] =
        useState("");

    const [messages, setMessages] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    // =========================================
    // LOCATION
    // =========================================

    const location = useLocation();

    // =========================================
    // ONLY SHOW IN:
    // /home
    // /post
    // /valuation
    // =========================================

    if (
        location.pathname !== "/home" &&
        location.pathname !== "/post" &&
        location.pathname !== "/valuation"
    ) {
        return null;
    }

    // =========================================
    // SEND MESSAGE
    // =========================================

    const sendMessage = async () => {

        if (!message.trim()) return;

        const userMessage = {
            sender: "user",
            text: message,
        };

        setMessages(prev => [
            ...prev,
            userMessage
        ]);

        setLoading(true);

        try {

            const res = await axios.post(
                "http://localhost:4000/api/chat",
                {
                    message,
                    formData
                }
            );

            const aiMessage = {
                sender: "ai",
                text: res.data.reply,
            };

            setMessages(prev => [
                ...prev,
                aiMessage
            ]);

            setMessage("");

        } catch (error) {

            console.log(error);

            const errorMessage = {
                sender: "ai",
                text:
                    "AI đang bận. Vui lòng thử lại.",
            };

            setMessages(prev => [
                ...prev,
                errorMessage
            ]);
        }

        setLoading(false);
    };

    // =========================================
    // ENTER KEY
    // =========================================

    const handleKeyDown = (e) => {

        if (e.key === "Enter") {
            sendMessage();
        }
    };

    // =========================================
    // UI
    // =========================================

    return (
        <>
            {/* FLOAT BUTTON */}

            <div
                onClick={() => setOpen(!open)}

                style={{
                    position: "fixed",
                    bottom: "20px",
                    right: "20px",
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "#2563EB",
                    color: "white",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    cursor: "pointer",
                    zIndex: 9999,
                    fontSize: "24px",
                    boxShadow:
                        "0 0 10px rgba(0,0,0,0.2)",
                }}
            >
                ✨
            </div>

            {/* CHAT BOX */}

            {
                open && (

                    <div
                        style={{
                            position: "fixed",
                            bottom: "90px",
                            right: "20px",
                            width: "360px",
                            height: "500px",
                            background: "white",
                            borderRadius: "15px",
                            boxShadow:
                                "0 0 15px rgba(0,0,0,0.2)",
                            display: "flex",
                            flexDirection: "column",
                            zIndex: 9999,
                            overflow: "hidden",
                        }}
                    >

                        {/* HEADER */}

                        <div
                            style={{
                                padding: "15px",
                                background: "#2563EB",
                                color: "white",
                                fontWeight: "bold",
                                fontSize: "18px",
                            }}
                        >
                            AI Real Estate Assistant
                        </div>
                        {/* MESSAGES */}

                        <div
                            style={{
                                flex: 1,
                                overflowY: "auto",
                                padding: "10px",
                                background: "#F9FAFB",
                            }}
                        >

                            {/* EXAMPLES */}

                            {
                                messages.length === 0 && (

                                    <div
                                        style={{
                                            marginBottom: "20px",
                                            color: "#666",
                                            fontSize: "14px",
                                            lineHeight: "28px",
                                        }}
                                    >
                                        <strong>Ví dụ:</strong>

                                        <br />

                                        • Tìm nhà Hà Đông dưới 5 tỷ

                                        <br />

                                        • Nhà phù hợp gia đình 4 người

                                        <br />

                                        • Viết mô tả bán nhà
                                    </div>
                                )
                            }

                            {/* CHAT MESSAGES */}

                            {
                                messages.map((msg, index) => (

                                    <div
                                        key={index}

                                        style={{
                                            textAlign:
                                                msg.sender === "user"
                                                    ? "right"
                                                    : "left",

                                            marginBottom: "10px",
                                        }}
                                    >

                                        <div
                                            style={{
                                                display: "inline-block",
                                                padding:
                                                    "10px 15px",

                                                borderRadius:
                                                    "15px",

                                                background:
                                                    msg.sender === "user"
                                                        ? "#2563EB"
                                                        : "white",

                                                color:
                                                    msg.sender === "user"
                                                        ? "white"
                                                        : "black",

                                                maxWidth: "80%",

                                                boxShadow:
                                                    "0 0 5px rgba(0,0,0,0.1)",
                                            }}
                                        >
                                            {msg.text}
                                        </div>

                                    </div>
                                ))
                            }

                            {
                                loading && (

                                    <div
                                        style={{
                                            marginTop: "10px",
                                            color: "#666",
                                            fontSize: "14px",
                                        }}
                                    >
                                        AI đang trả lời...
                                    </div>
                                )
                            }

                        </div>

                        {/* INPUT */}

                        <div
                            style={{
                                display: "flex",
                                padding: "10px",
                                borderTop:
                                    "1px solid #ddd",
                                background: "white",
                            }}
                        >

                            <input
                                value={message}

                                onChange={(e) =>
                                    setMessage(
                                        e.target.value
                                    )
                                }

                                onKeyDown={
                                    handleKeyDown
                                }

                                placeholder="Hỏi AI..."

                                style={{
                                    flex: 1,
                                    padding: "10px",
                                    border:
                                        "1px solid #ddd",
                                    borderRadius: "10px",
                                    outline: "none",
                                }}
                            />

                            <button
                                onClick={sendMessage}

                                style={{
                                    marginLeft: "10px",
                                    padding:
                                        "10px 15px",

                                    background: "#2563EB",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "10px",
                                    cursor: "pointer",
                                }}
                            >
                                Gửi
                            </button>

                        </div>

                    </div>
                )
            }
        </>
    );
}

export default ChatBot;