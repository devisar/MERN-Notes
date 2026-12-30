import { useState, useEffect } from "react";

function Message() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        setMessage("Welcome Students!");
    }, []);

    return (
        <div>
            <h2>React Hooks Example</h2>
            <h3>{message}</h3>
        </div>
    );
}

export default Message;