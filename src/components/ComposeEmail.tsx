"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(
    () => import("react-quill-new"),
    { ssr: false }
);

export default function ComposeEmail() {
    const [subject, setSubject] = useState("");
    const [content, setContent] = useState("");
    const [delay, setDelay] = useState(20);

    const handleSendEmails = () => {
        if (!subject || !content) {
            alert("Subject and content required!");
            return;
        }

        alert(
            "Frontend migration complete! Backend integration will be connected later."
        );
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-md mt-6">
            <h2 className="text-2xl font-bold mb-4">
                📧 Compose Email
            </h2>

            {/* Excel File */}
            <div className="mb-4">
                <label className="block font-semibold mb-2">
                    Excel File (Contacts)
                </label>
                <input
                    type="file"
                    className="w-full border p-2 rounded"
                />
            </div>

            {/* HTML Template */}
            <div className="mb-4">
                <label className="block font-semibold mb-2">
                    HTML Template (Optional)
                </label>
                <input
                    type="file"
                    className="w-full border p-2 rounded"
                />
            </div>

            {/* Delay */}
            <div className="mb-4">
                <label className="block font-semibold mb-2">
                    Delay Between Emails (seconds)
                </label>
                <input
                    type="number"
                    value={delay}
                    onChange={(e) => setDelay(Number(e.target.value))}
                    className="w-full border p-2 rounded"
                />
            </div>

            {/* Subject */}
            <div className="mb-4">
                <label className="block font-semibold mb-2">
                    Subject
                </label>
                <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Hello {{FirstName}}, welcome to {{Company}}!"
                    className="w-full border p-2 rounded"
                />
            </div>

            {/* Content */}
            <div className="mb-4">
                <label className="block font-semibold mb-2">
                    Email Content
                </label>

                <ReactQuill
                    theme="snow"
                    value={content}
                    onChange={setContent}
                    placeholder="Write your email content here..."
                />
            </div>

            {/* Button */}
            <button
                onClick={handleSendEmails}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
                Send Emails
            </button>
        </div>
    );
}