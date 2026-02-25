// components/ArticleCard.tsx
"use client";

import { useState } from "react";
import { Download, FileText, User } from "lucide-react";

interface Author {
    id: string;
    fullName: string;
    // ... add other fields if needed
}

interface Paper {
    id: string;
    title: string;
    Abstract?: string;
    otherAuthors: string[];
    pdfUrl: string;
    authors: Author[];
    volume?: {
        name: string;
        showDownloadLink: boolean;
    };
}

export default function ArticleCard({ paper }: { paper: Paper }) {
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [actionType, setActionType] = useState<"read" | "download" | null>(null);

    const authorsList = [
        ...paper.authors.map((a) => a.fullName),
        ...(paper.otherAuthors ?? []),
    ];

    const canAccess = paper.volume?.showDownloadLink === true;

    const handleProtectedAction = (type: "read" | "download") => {
        if (canAccess) {
            // Normal behavior
            if (type === "read") {
                window.open(paper.pdfUrl, "_blank", "noopener,noreferrer");
            } else if (type === "download") {
                const link = document.createElement("a");
                link.href = paper.pdfUrl;
                link.download = ""; // or set filename if you have it
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        } else {
            // Show login modal
            setActionType(type);
            setShowLoginModal(true);
        }
    };

    return (
        <>
            <article className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-tight hover:text-blue-700 transition-colors">
                    {paper.title}
                </h3>

                <div className="flex items-start mb-5 text-gray-700">
                    <User className="w-5 h-5 text-gray-500 mr-2.5 mt-1 flex-shrink-0" />
                    <div className="font-semibold">
                        {authorsList.map((name, idx, arr) => (
                            <span key={idx}>
                                {name}
                                {idx < arr.length - 1 ? ", " : "."}
                            </span>
                        ))}
                    </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                    {paper.Abstract}
                </p>


                {/* Action buttons */}
                <div className="flex flex-wrap gap-4 mt-6">
                    <button
                        onClick={() => handleProtectedAction("read")}
                        className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                    >
                        <FileText className="w-4 h-4 mr-2" />
                        Read Article
                    </button>

                    <button
                        onClick={() => handleProtectedAction("download")}
                        className={`inline-flex items-center px-6 py-2.5 rounded-lg font-medium transition-colors ${canAccess
                                ? "bg-green-600 hover:bg-green-700 text-white"
                                : "bg-amber-600 hover:bg-amber-700 text-white"
                            }`}
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                    </button>
                </div>
            </article>

            {/* Login modal – shown for either action when not allowed */}
            {showLoginModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative">
                        <button
                            onClick={() => setShowLoginModal(false)}
                            className="absolute top-4 right-5 text-gray-600 hover:text-gray-900 text-2xl"
                            aria-label="Close"
                        >
                            ×
                        </button>

                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                            Login Required
                        </h3>

                        <p className="text-gray-600 mb-6">
                            You need to be logged in to {actionType === "read" ? "read" : "download"} this article.
                        </p>

                        <div className="flex gap-4 justify-end">
                            <button
                                onClick={() => setShowLoginModal(false)}
                                className="px-5 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition"
                            >
                                Cancel
                            </button>

                            <a
                                href={`/login?redirect=${encodeURIComponent(window.location.pathname)}`}
                                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
                            >
                                Log In
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}