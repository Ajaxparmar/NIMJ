// // components/ArticleCard.tsx
// "use client";

// import { useState } from "react";
// import { Download, FileText, User } from "lucide-react";

// interface Author {
//     id: string;
//     fullName: string;
//     // ... add other fields if needed
// }

// interface Paper {
//     id: string;
//     title: string;
//     Abstract?: string;
//     otherAuthors: string[];
//     pdfUrl: string;
//     authors: Author[];
//     volume?: {
//         name: string;
//         showDownloadLink: boolean;
//     };
// }

// export default function ArticleCard({ paper }: { paper: Paper }) {
//     const [showLoginModal, setShowLoginModal] = useState(false);
//     const [actionType, setActionType] = useState<"read" | "download" | null>(null);

//     const authorsList = [
//         ...paper.authors.map((a) => a.fullName),
//         ...(paper.otherAuthors ?? []),
//     ];

//     const canAccess = paper.volume?.showDownloadLink === true;

//     const handleProtectedAction = (type: "read" | "download") => {
//         if (canAccess) {
//             // Normal behavior
//             if (type === "read") {
//                 window.open(paper.pdfUrl, "_blank", "noopener,noreferrer");
//             } else if (type === "download") {
//                 const link = document.createElement("a");
//                 link.href = paper.pdfUrl;
//                 link.download = ""; // or set filename if you have it
//                 document.body.appendChild(link);
//                 link.click();
//                 document.body.removeChild(link);
//             }
//         } else {
//             // Show login modal
//             setActionType(type);
//             setShowLoginModal(true);
//         }
//     };

//     return (
//         <>
//             <article className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-shadow duration-300">
//                 <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-tight hover:text-blue-700 transition-colors">
//                     {paper.title}
//                 </h3>

//                 <div className="flex items-start mb-5 text-gray-700">
//                     <User className="w-5 h-5 text-gray-500 mr-2.5 mt-1 flex-shrink-0" />
//                     <div className="font-semibold">
//                         {authorsList.map((name, idx, arr) => (
//                             <span key={idx}>
//                                 {name}
//                                 {idx < arr.length - 1 ? ", " : "."}
//                             </span>
//                         ))}
//                     </div>
//                 </div>
//                 <p className="text-gray-700 leading-relaxed">
//                     {paper.Abstract}
//                 </p>


//                 {/* Action buttons */}
//                 <div className="flex flex-wrap gap-4 mt-6">
//                     <button
//                         onClick={() => handleProtectedAction("read")}
//                         className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
//                     >
//                         <FileText className="w-4 h-4 mr-2" />
//                         Read Article
//                     </button>

//                     <button
//                         onClick={() => handleProtectedAction("download")}
//                         className={`inline-flex items-center px-6 py-2.5 rounded-lg font-medium transition-colors ${canAccess
//                                 ? "bg-green-600 hover:bg-green-700 text-white"
//                                 : "bg-amber-600 hover:bg-amber-700 text-white"
//                             }`}
//                     >
//                         <Download className="w-4 h-4 mr-2" />
//                         Download PDF
//                     </button>
//                 </div>
//             </article>

//             {/* Login modal – shown for either action when not allowed */}
//             {showLoginModal && (
//                 <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//                     <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative">
//                         <button
//                             onClick={() => setShowLoginModal(false)}
//                             className="absolute top-4 right-5 text-gray-600 hover:text-gray-900 text-2xl"
//                             aria-label="Close"
//                         >
//                             ×
//                         </button>

//                         <h3 className="text-xl font-bold text-gray-900 mb-4">
//                             Login Required
//                         </h3>

//                         <p className="text-gray-600 mb-6">
//                             You need to be logged in to {actionType === "read" ? "read" : "download"} this article.
//                         </p>

//                         <div className="flex gap-4 justify-end">
//                             <button
//                                 onClick={() => setShowLoginModal(false)}
//                                 className="px-5 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition"
//                             >
//                                 Cancel
//                             </button>

//                             <a
//                                 href={`/login?redirect=${encodeURIComponent(window.location.pathname)}`}
//                                 className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
//                             >
//                                 Log In
//                             </a>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// }

// "use client";

// import { useState } from "react";
// import { Download, FileText, User, X } from "lucide-react";
// import { signIn } from "next-auth/react";
// import { toast } from "sonner";
// import { useRouter } from "next/navigation";

// interface Author {
//     id: string;
//     fullName: string;
// }

// interface Paper {
//     id: string;
//     title: string;
//     Abstract?: string;
//     otherAuthors: string[];
//     pdfUrl: string;
//     authors: Author[];
//     isPublic?: boolean; // 👈 add this
//     volume?: {
//         name: string;
//         showDownloadLink: boolean;
//     };
// }

// export default function ArticleCard({ paper }: { paper: Paper }) {
//     const [showLoginModal, setShowLoginModal] = useState(false);
//     const [actionType, setActionType] = useState<"read" | "download" | null>(null);
//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");
//     const [isLoading, setIsLoading] = useState(false);

//     const router = useRouter();

//     const authorsList = [
//         ...paper.authors.map((a) => a.fullName),
//         ...(paper.otherAuthors ?? []),
//     ];

//     const canAccess = paper.volume?.showDownloadLink === true;

//     const executeAction = (type: "read" | "download") => {
//         if (type === "read") {
//             window.open(paper.pdfUrl, "_blank", "noopener,noreferrer");
//         } else {
//             const link = document.createElement("a");
//             link.href = paper.pdfUrl;
//             link.download = "";
//             document.body.appendChild(link);
//             link.click();
//             document.body.removeChild(link);
//         }
//     };

//     const handleProtectedAction = (type: "read" | "download") => {
//         if (canAccess) {
//             executeAction(type);
//         } else {
//             setActionType(type);
//             setShowLoginModal(true);
//         }
//     };

//     const handleLogin = async (e: React.FormEvent) => {
//         e.preventDefault();
//         if (!username || !password) {
//             toast.error("Please enter both username and password");
//             return;
//         }
//         setIsLoading(true);
//         try {
//             const result = await signIn("credentials", {
//                 username,
//                 password,
//                 redirect: false,
//             });

//             if (result?.error) {
//                 toast.error("Invalid username or password");
//                 setIsLoading(false);
//                 return;
//             }

//             if (result?.ok) {
//                 toast.success("Login successful!");
//                 setTimeout(async () => {
//                     const response = await fetch("/api/auth/session");
//                     const sessionData = await response.json();

//                     setIsLoading(false);
//                     setShowLoginModal(false);
//                     setUsername("");
//                     setPassword("");

//                     // After login, redirect admins or execute the pending action
//                     if (
//                         sessionData?.user?.role === "ADMIN" ||
//                         sessionData?.user?.role === "SUPER_ADMIN"
//                     ) {
//                         router.push("/admin/users");
//                     } else {
//                         // Execute the originally requested action now that they're logged in
//                         if (actionType) {
//                             executeAction(actionType);
//                         }
//                     }
//                 }, 500);
//             }
//         } catch (error) {
//             console.error("Login error:", error);
//             toast.error("An error occurred during login");
//             setIsLoading(false);
//         }
//     };

//     const handleCloseModal = () => {
//         setShowLoginModal(false);
//         setUsername("");
//         setPassword("");
//         setActionType(null);
//     };

//     return (
//         <>
//             <article className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-shadow duration-300">
//                 <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-tight hover:text-blue-700 transition-colors">
//                     {paper.title}
//                 </h3>

//                 <div className="flex items-start mb-5 text-gray-700">
//                     <User className="w-5 h-5 text-gray-500 mr-2.5 mt-1 flex-shrink-0" />
//                     <div className="font-semibold">
//                         {authorsList.map((name, idx, arr) => (
//                             <span key={idx}>
//                                 {name}
//                                 {idx < arr.length - 1 ? ", " : "."}
//                             </span>
//                         ))}
//                     </div>
//                 </div>

//                 <p className="text-gray-700 leading-relaxed">{paper.Abstract}</p>

//                 {/* Action buttons */}
//                 <div className="flex flex-wrap gap-4 mt-6">
//                     <button
//                         onClick={() => handleProtectedAction("read")}
//                         className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
//                     >
//                         <FileText className="w-4 h-4 mr-2" />
//                         Read Article
//                     </button>

//                     <button
//                         onClick={() => handleProtectedAction("download")}
//                         className={`inline-flex items-center px-6 py-2.5 rounded-lg font-medium transition-colors ${
//                             canAccess
//                                 ? "bg-green-600 hover:bg-green-700 text-white"
//                                 : "bg-amber-600 hover:bg-amber-700 text-white"
//                         }`}
//                     >
//                         <Download className="w-4 h-4 mr-2" />
//                         Download PDF
//                     </button>
//                 </div>
//             </article>

//             {/* Sign In Modal */}
//             {showLoginModal && (
//                 <div
//                     className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
//                     onClick={handleCloseModal}
//                 >
//                     <div
//                         className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         {/* Modal Header */}
//                         <div className="flex items-center justify-between px-6 py-4 border-b">
//                             <h2 className="text-xl font-semibold text-gray-900">
//                                 Sign in to ScienceDirect
//                             </h2>
//                             <button onClick={handleCloseModal} aria-label="Close">
//                                 <X className="h-6 w-6 text-gray-500 hover:text-gray-700" />
//                             </button>
//                         </div>

//                         {/* Modal Body */}
//                         <div className="p-6 space-y-6">
//                             <p className="text-sm text-gray-600">
//                                 You need to sign in to{" "}
//                                 <span className="font-medium text-gray-800">
//                                     {actionType === "read" ? "read" : "download"}
//                                 </span>{" "}
//                                 this article.
//                             </p>

//                             <div className="space-y-4">
//                                 <h3 className="text-lg font-medium text-gray-800">
//                                     Sign in with your account
//                                 </h3>

//                                 <form onSubmit={handleLogin} className="space-y-4">
//                                     <div>
//                                         <label
//                                             htmlFor="card-username"
//                                             className="block text-sm font-medium text-gray-700 mb-1"
//                                         >
//                                             Username
//                                         </label>
//                                         <input
//                                             type="text"
//                                             id="card-username"
//                                             value={username}
//                                             onChange={(e) => setUsername(e.target.value)}
//                                             disabled={isLoading}
//                                             className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm disabled:bg-gray-100"
//                                             placeholder="Enter username"
//                                         />
//                                     </div>

//                                     <div>
//                                         <label
//                                             htmlFor="card-password"
//                                             className="block text-sm font-medium text-gray-700 mb-1"
//                                         >
//                                             Password
//                                         </label>
//                                         <input
//                                             type="password"
//                                             id="card-password"
//                                             value={password}
//                                             onChange={(e) => setPassword(e.target.value)}
//                                             disabled={isLoading}
//                                             className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm disabled:bg-gray-100"
//                                             placeholder="Enter password"
//                                         />
//                                     </div>

//                                     <button
//                                         type="submit"
//                                         disabled={isLoading}
//                                         className="w-full bg-blue-600 text-white py-2.5 rounded-md font-medium hover:bg-blue-700 disabled:bg-blue-400 flex items-center justify-center gap-2 transition-colors"
//                                     >
//                                         {isLoading ? (
//                                             <>
//                                                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
//                                                 Signing in...
//                                             </>
//                                         ) : (
//                                             "Sign in"
//                                         )}
//                                     </button>
//                                 </form>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// }


"use client";

import { useState } from "react";
import { Download, FileText, User, X } from "lucide-react";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface Author {
    id: string;
    fullName: string;
}

interface Paper {
    id: string;
    title: string;
    Abstract?: string;
    otherAuthors: string[];
    pdfUrl: string;
    authors: Author[];
    isPublic?: boolean; // 👈 add your public/private flag here
    volume?: {
        name: string;
        showDownloadLink: boolean;
    };
}

export default function ArticleCard({ paper }: { paper: Paper }) {
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [actionType, setActionType] = useState<"read" | "download" | null>(null);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    const authorsList = [
        ...paper.authors.map((a) => a.fullName),
        ...(paper.otherAuthors ?? []),
    ];

    // ✅ Public papers OR volume with showDownloadLink = no login needed
    const canAccess = paper.isPublic === true || paper.volume?.showDownloadLink === true;
    
    const executeAction = (type: "read" | "download") => {
        if (type === "read") {
            window.open(paper.pdfUrl, "_blank", "noopener,noreferrer");
        } else {
            const link = document.createElement("a");
            link.href = paper.pdfUrl;
            link.download = "";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const handleProtectedAction = (type: "read" | "download") => {
        if (canAccess) {
            executeAction(type); // ✅ Public: go straight to action
        } else {
            setActionType(type);
            setShowLoginModal(true); // 🔒 Private: show login modal
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!username || !password) {
            toast.error("Please enter both username and password");
            return;
        }
        setIsLoading(true);
        try {
            const result = await signIn("credentials", {
                username,
                password,
                redirect: false,
            });

            if (result?.error) {
                toast.error("Invalid username or password");
                setIsLoading(false);
                return;
            }

            if (result?.ok) {
                toast.success("Login successful!");
                setTimeout(async () => {
                    const response = await fetch("/api/auth/session");
                    const sessionData = await response.json();

                    setIsLoading(false);
                    setShowLoginModal(false);
                    setUsername("");
                    setPassword("");

                    if (
                        sessionData?.user?.role === "ADMIN" ||
                        sessionData?.user?.role === "SUPER_ADMIN"
                    ) {
                        router.push("/admin/users");
                    } else {
                        if (actionType) {
                            executeAction(actionType);
                        }
                    }
                }, 500);
            }
        } catch (error) {
            console.error("Login error:", error);
            toast.error("An error occurred during login");
            setIsLoading(false);
        }
    };

    const handleCloseModal = () => {
        setShowLoginModal(false);
        setUsername("");
        setPassword("");
        setActionType(null);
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

                <p className="text-gray-700 leading-relaxed">{paper.Abstract}</p>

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
                        className={`inline-flex items-center px-6 py-2.5 rounded-lg font-medium transition-colors ${
                            canAccess
                                ? "bg-green-600 hover:bg-green-700 text-white"
                                : "bg-amber-600 hover:bg-amber-700 text-white"
                        }`}
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                    </button>
                </div>
            </article>

            {/* Sign In Modal — only shown for private papers */}
            {showLoginModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    onClick={handleCloseModal}
                >
                    <div
                        className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b">
                            <h2 className="text-xl font-semibold text-gray-900">
                                Sign in to access
                            </h2>
                            <button onClick={handleCloseModal} aria-label="Close">
                                <X className="h-6 w-6 text-gray-500 hover:text-gray-700" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 space-y-6">
                            <p className="text-sm text-gray-600">
                                You need to sign in to{" "}
                                <span className="font-medium text-gray-800">
                                    {actionType === "read" ? "read" : "download"}
                                </span>{" "}
                                this article.
                            </p>

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium text-gray-800">
                                    Sign in with your account
                                </h3>

                                <form onSubmit={handleLogin} className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="card-username"
                                            className="block text-sm font-medium text-gray-700 mb-1"
                                        >
                                            Username
                                        </label>
                                        <input
                                            type="text"
                                            id="card-username"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            disabled={isLoading}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm disabled:bg-gray-100"
                                            placeholder="Enter username"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="card-password"
                                            className="block text-sm font-medium text-gray-700 mb-1"
                                        >
                                            Password
                                        </label>
                                        <input
                                            type="password"
                                            id="card-password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            disabled={isLoading}
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm disabled:bg-gray-100"
                                            placeholder="Enter password"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full bg-blue-600 text-white py-2.5 rounded-md font-medium hover:bg-blue-700 disabled:bg-blue-400 flex items-center justify-center gap-2 transition-colors"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                                                Signing in...
                                            </>
                                        ) : (
                                            "Sign in"
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}