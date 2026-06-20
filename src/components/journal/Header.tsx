// 'use client';
// import { useState } from 'react';
// import { ChevronDown, ExternalLink, Menu, Search, X } from 'lucide-react';
// import Link from 'next/link';
// import { signIn, signOut, useSession } from 'next-auth/react';
// import { useRouter } from 'next/navigation';
// import { toast } from 'sonner';

// export default function ScienceDirectHeader() {
//   const [isSignInOpen, setIsSignInOpen] = useState(false);
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const { data: session, status } = useSession();
//   const router = useRouter();

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!username || !password) {
//       toast.error('Please enter both username and password');
//       return;
//     }
//     setIsLoading(true);
//     try {
//       const result = await signIn('credentials', {
//         username,
//         password,
//         redirect: false,
//       });
//       if (result?.error) {
//         toast.error('Invalid username or password');
//         setIsLoading(false);
//         return;
//       }
//       if (result?.ok) {
//         toast.success('Login successful!');
//         setTimeout(async () => {
//           const response = await fetch('/api/auth/session');
//           const sessionData = await response.json();
//           setIsSignInOpen(false);
//           setUsername('');
//           setPassword('');
//           setIsLoading(false);
//           if (
//             sessionData?.user?.role === 'ADMIN' ||
//             sessionData?.user?.role === 'SUPER_ADMIN'
//           ) {
//             router.push('/admin/users');
//           } else {
//             router.push('/pages/my-papers');
//           }
//         }, 500);
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       toast.error('An error occurred during login');
//       setIsLoading(false);
//     }
//   };

//   const handleLogout = async () => {
//     await signOut({ redirect: false });
//     toast.success('Logged out successfully');
//     router.push('/');
//     setIsMobileMenuOpen(false);
//   };

//   return (
//     <header className="bg-white">
//       {/* 1. Global Top Bar - more compact on mobile */}
//       <div className="bg-white border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap justify-between items-center text-sm gap-3">
//           {/* Left: Logo + Links */}
//           <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
//             <div className="flex items-center gap-2">
//               <img src="/logotop.svg" alt="ScienceDirect Logo" className="h-7 w-7 sm:h-8 sm:w-8" />
//               <span className="font-bold text-orange-600 text-base sm:text-lg">SCIENCE DIRECT</span>
//             </div>
//             <a href="#" className="text-gray-700 hover:text-blue-700 hidden sm:block">
//               Journals & Books
//             </a>
//           </div>

//           {/* Right: Utility links + Auth */}
//           <div className="flex items-center gap-4 sm:gap-6 text-gray-700 flex-wrap justify-end">
//             <a href="#" className="hover:text-blue-700 hidden xs:flex items-center gap-1">
//               <span>?</span> Help
//             </a>
//             <a href="#" className="hover:text-blue-700 flex items-center gap-1">
//               <Search className="h-4 w-4" /> <span className="hidden sm:inline">Search</span>
//             </a>

//             {status === 'loading' ? (
//               <span className="text-gray-400 text-sm">Loading...</span>
//             ) : session ? (
//               <div className="flex items-center gap-3 sm:gap-4">
//                 <span className="font-medium text-sm hidden sm:inline">
//                   {session.user?.email || session.user?.name}
//                 </span>
//                 {session.user?.role === 'ADMIN' || session.user?.role === 'SUPER_ADMIN' ? (
//                   <Link href="/admin/users" className="text-blue-700 hover:underline text-sm">
//                     Admin
//                   </Link>
//                 ) : (
//                   <Link href="/pages/my-papers" className="text-blue-700 hover:underline text-sm">
//                     My Papers
//                   </Link>
//                 )}
//                 <button
//                   onClick={handleLogout}
//                   className="text-gray-600 hover:text-red-600 text-sm font-medium"
//                 >
//                   Sign out
//                 </button>
//               </div>
//             ) : (
//               <button
//                 onClick={() => setIsSignInOpen(true)}
//                 className="hover:text-blue-700 font-medium text-sm"
//               >
//                 Sign in
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* 2. Journal Banner - better mobile stacking */}
//       <div className="bg-gray-100 border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
//           <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
//             {/* Journal Cover - constrained height on mobile */}
//             <div className="w-40 sm:w-48 h-52 sm:h-64 rounded shadow-md flex-shrink-0 overflow-hidden border border-gray-400 mx-auto sm:mx-0">
//               <img
//                 src="/logo.jpg"
//                 alt="Journal Cover"
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             {/* Title + Metrics */}
//             <div className="flex-1 text-center sm:text-left">
//               <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">
//                 International Journal of Information Management
//               </h1>
//               <div className="mt-4 flex flex-wrap justify-center sm:justify-start items-center gap-x-6 sm:gap-x-8 gap-y-3 text-base sm:text-lg">
//                 <span className="px-4 py-1 bg-green-100 text-green-800 rounded-full font-medium text-sm sm:text-base">
//                   Supports open access
//                 </span>
//                 <div className="flex items-center gap-2">
//                   <span className="font-semibold">54.9</span>
//                   <span className="text-gray-600">CiteScore</span>
//                 </div>
//                 <div className="h-5 border-l border-gray-400 hidden sm:block" />
//                 <div className="flex items-center gap-2">
//                   <span className="font-semibold">27.0</span>
//                   <span className="text-gray-600">Impact Factor</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 3. Navigation Bar - with hamburger menu on mobile */}
//       <nav className="bg-white border-b border-gray-200 shadow-sm relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between py-3">
//             {/* Hamburger button - visible only on mobile */}
//             <button
//               className="lg:hidden text-gray-700 p-2 -ml-2"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               aria-label="Toggle menu"
//             >
//               {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>

//             {/* Desktop menu */}
//             <div className="hidden lg:flex flex-wrap items-center gap-x-8 text-sm font-medium text-gray-700">
//               {/* Articles & Issues */}
//               <div className="relative group">
//                 <button className="flex items-center gap-1 py-2 hover:text-blue-700 transition-colors">
//                   Articles & Issues <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
//                 </button>
//                 <div className="absolute left-0 top-full mt-1 hidden group-hover:block w-64 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
//                   <Link href="/journal/international-journal-of-information-management/pages/Current" className="block px-5 py-2.5 hover:bg-gray-50">Latest issue</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Archives" className="block px-5 py-2.5 hover:bg-gray-50">All issues</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/special-issues" className="block px-5 py-2.5 hover:bg-gray-50">Special issues and article collections</Link>
//                   <div className="border-t border-gray-100 my-1" />
//                   <Link href="/journal/international-journal-of-information-management/pages/Alerts" className="block px-5 py-2.5 hover:bg-gray-50">Alerts setup</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/RSS" className="block px-5 py-2.5 hover:bg-gray-50">RSS</Link>
//                 </div>
//               </div>

//               {/* About */}
//               <div className="relative group">
//                 <button className="flex items-center gap-1 py-2 hover:text-blue-700 transition-colors">
//                   About <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
//                 </button>
//                 <div className="absolute left-0 top-full mt-1 hidden group-hover:block w-56 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
//                   <Link href="/journal/international-journal-of-information-management/pages/About" className="block px-5 py-2.5 hover:bg-gray-50">Aims and scope</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Editorial" className="block px-5 py-2.5 hover:bg-gray-50">Editorial board</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Insights" className="block px-5 py-2.5 hover:bg-gray-50">Journal Insights</Link>
//                 </div>
//               </div>

//               {/* Publish */}
//               <div className="relative group">
//                 <button className="flex items-center gap-1 py-2 hover:text-blue-700 transition-colors">
//                   Publish <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
//                 </button>
//                 <div className="absolute left-0 top-full mt-1 hidden group-hover:block w-64 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
//                   <Link href="/journal/international-journal-of-information-management/pages/Submit" className="block px-5 py-2.5 hover:bg-gray-50">Submit your article</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Scope/author-guidelines" className="block px-5 py-2.5 hover:bg-gray-50">Guide for authors</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Openaccess" className="block px-5 py-2.5 hover:bg-gray-50">Open Access</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Track-paper" className="block px-5 py-2.5 hover:bg-gray-50">Track your accepted paper</Link>
//                 </div>
//               </div>
//             </div>

//             {/* Right side - always visible */}
//             <div className="flex items-center gap-4 sm:gap-6 ml-auto lg:ml-0">
//               <div className="hidden sm:flex items-center gap-2 border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-600 bg-white hover:border-gray-400 cursor-pointer transition">
//                 <Search className="h-4 w-4 text-gray-500" />
//                 Search in this journal
//               </div>
//               <Link
//                 href="/journal/international-journal-of-information-management/pages/Submit"
//                 className="flex items-center gap-1 text-blue-700 hover:underline font-medium text-sm"
//               >
//                 Submit <ExternalLink className="h-4 w-4" />
//               </Link>
//               <Link href="/journal/international-journal-of-information-management/pages/Scope/author-guidelines" className="text-blue-700 hover:underline text-sm hidden md:block">
//                 Guide for authors
//               </Link>
//             </div>
//           </div>

//           {/* Mobile menu panel */}
//           {isMobileMenuOpen && (
//             <div className="lg:hidden border-t border-gray-200 py-4 px-2 bg-white">
//               <div className="flex flex-col gap-2 text-sm font-medium text-gray-800">
//                 <div className="space-y-1">
//                   <div className="font-semibold px-3 py-2">Articles & Issues</div>
//                   <Link href="/pages/Current" className="block px-6 py-2 hover:bg-gray-50">Latest issue</Link>
//                   <Link href="/pages/Archives" className="block px-6 py-2 hover:bg-gray-50">All issues</Link>
//                   <Link href="/pages/special-issues" className="block px-6 py-2 hover:bg-gray-50">Special issues</Link>
//                 </div>

//                 <div className="space-y-1">
//                   <div className="font-semibold px-3 py-2">About</div>
//                   <Link href="/journal/international-journal-of-information-management/pages/About" className="block px-6 py-2 hover:bg-gray-50">Aims and scope</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Editorial" className="block px-6 py-2 hover:bg-gray-50">Editorial board</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Insights" className="block px-6 py-2 hover:bg-gray-50">Journal metrics</Link>
//                 </div>

//                 <div className="space-y-1">
//                   <div className="font-semibold px-3 py-2">Publish</div>
//                   <Link href="/journal/international-journal-of-information-management/pages/Submit" className="block px-6 py-2 hover:bg-gray-50">Submit your article</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Scope/author-guidelines" className="block px-6 py-2 hover:bg-gray-50">Guide for authors</Link>
//                   <Link href="/journal/international-journal-of-information-management/pages/Openaccess" className="block px-6 py-2 hover:bg-gray-50">Open Access</Link>
//                 </div>

//                 {/* Mobile-only extra links */}
//                 <Link href="/journal/international-journal-of-information-management/pages/Scope/author-guidelines" className="block px-3 py-2 text-blue-700 hover:underline md:hidden">
//                   Guide for authors
//                 </Link>
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* Sign In Modal - unchanged, already quite good */}
//       {isSignInOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
//           onClick={() => setIsSignInOpen(false)}
//         >
//           <div
//             className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-center justify-between px-6 py-4 border-b">
//               <h2 className="text-xl font-semibold text-gray-900">Sign in to ScienceDirect</h2>
//               <button onClick={() => setIsSignInOpen(false)} aria-label="Close">
//                 <X className="h-6 w-6 text-gray-500 hover:text-gray-700" />
//               </button>
//             </div>
//             <div className="p-6 space-y-6">
//               <div className="space-y-4">
//                 <h3 className="text-lg font-medium text-gray-800">Sign in with your account</h3>
//                 <form onSubmit={handleLogin} className="space-y-4">
//                   <div>
//                     <label htmlFor="modal-username" className="block text-sm font-medium text-gray-700 mb-1">
//                       Username
//                     </label>
//                     <input
//                       type="text"
//                       id="modal-username"
//                       value={username}
//                       onChange={(e) => setUsername(e.target.value)}
//                       disabled={isLoading}
//                       className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm disabled:bg-gray-100"
//                       placeholder="Enter username"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="modal-password" className="block text-sm font-medium text-gray-700 mb-1">
//                       Password
//                     </label>
//                     <input
//                       type="password"
//                       id="modal-password"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       disabled={isLoading}
//                       className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm disabled:bg-gray-100"
//                       placeholder="Enter password"
//                     />
//                   </div>
//                   <button
//                     type="submit"
//                     disabled={isLoading}
//                     className="w-full bg-blue-600 text-white py-2.5 rounded-md font-medium hover:bg-blue-700 disabled:bg-blue-400 flex items-center justify-center gap-2 transition-colors"
//                   >
//                     {isLoading ? (
//                       <>
//                         <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
//                         Signing in...
//                       </>
//                     ) : (
//                       'Sign in'
//                     )}
//                   </button>
//                 </form>
//               </div>
//               {/* ... institutional login placeholder remains ... */}
//             </div>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }


'use client';
import { useState } from 'react';
import { ChevronDown, ExternalLink, Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function ScienceDirectHeader() {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: session, status } = useSession();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please enter both username and password');
      return;
    }
    setIsLoading(true);
    try {
      const result = await signIn('credentials', {
        username,
        password,
        redirect: false,
      });
      if (result?.error) {
        toast.error('Invalid username or password');
        setIsLoading(false);
        return;
      }
      if (result?.ok) {
        toast.success('Login successful!');
        setTimeout(async () => {
          const response = await fetch('/api/auth/session');
          const sessionData = await response.json();
          setIsSignInOpen(false);
          setUsername('');
          setPassword('');
          setIsLoading(false);
          if (
            sessionData?.user?.role === 'ADMIN' ||
            sessionData?.user?.role === 'SUPER_ADMIN'
          ) {
            router.push('/admin/users');
          } else {
            router.push('/journal/international-journal-of-information-management/pages/my-papers');
          }
        }, 500);
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('An error occurred during login');
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut({ redirect: false });
    toast.success('Logged out successfully');
    router.push('/');
    setIsMobileMenuOpen(false);
  };

  const handleTrackPaper = (e: React.MouseEvent) => {
    e.preventDefault();
    if (session) {
      router.push('/journal/international-journal-of-information-management/pages/my-papers');
    } else {
      setIsSignInOpen(true);
    }
  };

  return (
    <header className="bg-white">
      {/* 1. Global Top Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap justify-between items-center text-sm gap-3">
          {/* Left: Logo + Links */}
          <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
            <div className="flex items-center gap-2">
              <img src="/logotop.svg" alt="ScienceDirect Logo" className="h-7 w-7 sm:h-8 sm:w-8" />
              <span className="font-bold text-orange-600 text-base sm:text-lg">SCIENCE DIRECT</span>
            </div>
            <a href="#" className="text-gray-700 hover:text-blue-700 hidden sm:block">
              Journals & Books
            </a>
          </div>

          {/* Right: Utility links + Auth */}
          <div className="flex items-center gap-4 sm:gap-6 text-gray-700 flex-wrap justify-end">
            <a href="#" className="hover:text-blue-700 hidden xs:flex items-center gap-1">
              <span>?</span> Help
            </a>
            <a href="#" className="hover:text-blue-700 flex items-center gap-1">
              <Search className="h-4 w-4" /> <span className="hidden sm:inline">Search</span>
            </a>

            {status === 'loading' ? (
              <span className="text-gray-400 text-sm">Loading...</span>
            ) : session ? (
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="font-medium text-sm hidden sm:inline">
                  {session.user?.email || session.user?.name}
                </span>
                {session.user?.role === 'ADMIN' || session.user?.role === 'SUPER_ADMIN' ? (
                  <Link href="/admin/users" className="text-blue-700 hover:underline text-sm">
                    Admin
                  </Link>
                ) : (
                  <Link href="/journal/international-journal-of-information-management/pages/my-papers" className="text-blue-700 hover:underline text-sm">
                    My Papers
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-red-600 text-sm font-medium"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSignInOpen(true)}
                className="hover:text-blue-700 font-medium text-sm"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Journal Banner */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
            {/* Journal Cover */}
            <div className="w-40 sm:w-48 h-52 sm:h-64 rounded shadow-md flex-shrink-0 overflow-hidden border border-gray-400 mx-auto sm:mx-0">
              <img
                src="/logo.jpg"
                alt="Journal Cover"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Title + Metrics */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">
                International Journal of Information Management
              </h1>
              <div className="mt-4 flex flex-wrap justify-center sm:justify-start items-center gap-x-6 sm:gap-x-8 gap-y-3 text-base sm:text-lg">
                <span className="px-4 py-1 bg-green-100 text-green-800 rounded-full font-medium text-sm sm:text-base">
                  Supports open access
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">54.9</span>
                  <span className="text-gray-600">CiteScore</span>
                </div>
                <div className="h-5 border-l border-gray-400 hidden sm:block" />
                <div className="flex items-center gap-2">
                  <span className="font-semibold">27.0</span>
                  <span className="text-gray-600">Impact Factor</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 shadow-sm relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            {/* Hamburger button */}
            <button
              className="lg:hidden text-gray-700 p-2 -ml-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Desktop menu */}
            <div className="hidden lg:flex flex-wrap items-center gap-x-8 text-sm font-medium text-gray-700">
              {/* Articles & Issues */}
              <div className="relative group">
                <button className="flex items-center gap-1 py-2 hover:text-blue-700 transition-colors">
                  Articles & Issues <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute left-0 top-full mt-1 hidden group-hover:block w-64 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
                  <Link href="/journal/international-journal-of-information-management/pages/Current" className="block px-5 py-2.5 hover:bg-gray-50">Latest issue</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Archives" className="block px-5 py-2.5 hover:bg-gray-50">All issues</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/special-issues" className="block px-5 py-2.5 hover:bg-gray-50">Special issues and article collections</Link>
                  <div className="border-t border-gray-100 my-1" />
                  <Link href="/journal/international-journal-of-information-management/pages" className="block px-5 py-2.5 hover:bg-gray-50">Alerts setup</Link>
                  <Link href="/journal/international-journal-of-information-management/pages" className="block px-5 py-2.5 hover:bg-gray-50">RSS</Link>
                </div>
              </div>

              {/* About */}
              <div className="relative group">
                <button className="flex items-center gap-1 py-2 hover:text-blue-700 transition-colors">
                  About <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute left-0 top-full mt-1 hidden group-hover:block w-56 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
                  <Link href="/journal/international-journal-of-information-management/pages/About" className="block px-5 py-2.5 hover:bg-gray-50">Aims and scope</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Editorial" className="block px-5 py-2.5 hover:bg-gray-50">Editorial board</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Insights" className="block px-5 py-2.5 hover:bg-gray-50">Journal Insights</Link>
                </div>
              </div>

              {/* Publish */}
              <div className="relative group">
                <button className="flex items-center gap-1 py-2 hover:text-blue-700 transition-colors">
                  Publish <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute left-0 top-full mt-1 hidden group-hover:block w-64 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
                  <Link href="/journal/international-journal-of-information-management/pages/Submit" className="block px-5 py-2.5 hover:bg-gray-50">Submit your article</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Scope/author-guidelines" className="block px-5 py-2.5 hover:bg-gray-50">Guide for authors</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Openaccess" className="block px-5 py-2.5 hover:bg-gray-50">Open Access</Link>
                  {/* Track paper — opens login if not signed in, goes to my-papers if signed in */}
                  <button
                    onClick={handleTrackPaper}
                    className="block w-full text-left px-5 py-2.5 hover:bg-gray-50"
                  >
                    Track your accepted paper
                  </button>
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4 sm:gap-6 ml-auto lg:ml-0">
              <div className="hidden sm:flex items-center gap-2 border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-600 bg-white hover:border-gray-400 cursor-pointer transition">
                <Search className="h-4 w-4 text-gray-500" />
                Search in this journal
              </div>
              <Link
                href="/journal/international-journal-of-information-management/pages/Submit"
                className="flex items-center gap-1 text-blue-700 hover:underline font-medium text-sm"
              >
                Submit <ExternalLink className="h-4 w-4" />
              </Link>
              <Link href="/journal/international-journal-of-information-management/pages/Scope/author-guidelines" className="text-blue-700 hover:underline text-sm hidden md:block">
                Guide for authors
              </Link>
            </div>
          </div>

          {/* Mobile menu panel */}
          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4 px-2 bg-white">
              <div className="flex flex-col gap-2 text-sm font-medium text-gray-800">
                <div className="space-y-1">
                  <div className="font-semibold px-3 py-2">Articles & Issues</div>
                  <Link href="/journal/international-journal-of-information-management/pages/Current" className="block px-6 py-2 hover:bg-gray-50">Latest issue</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Archives" className="block px-6 py-2 hover:bg-gray-50">All issues</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/special-issues" className="block px-6 py-2 hover:bg-gray-50">Special issues</Link>
                </div>

                <div className="space-y-1">
                  <div className="font-semibold px-3 py-2">About</div>
                  <Link href="/journal/international-journal-of-information-management/pages/About" className="block px-6 py-2 hover:bg-gray-50">Aims and scope</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Editorial" className="block px-6 py-2 hover:bg-gray-50">Editorial board</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Insights" className="block px-6 py-2 hover:bg-gray-50">Journal metrics</Link>
                </div>

                <div className="space-y-1">
                  <div className="font-semibold px-3 py-2">Publish</div>
                  <Link href="/journal/international-journal-of-information-management/pages/Submit" className="block px-6 py-2 hover:bg-gray-50">Submit your article</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Scope/author-guidelines" className="block px-6 py-2 hover:bg-gray-50">Guide for authors</Link>
                  <Link href="/journal/international-journal-of-information-management/pages/Openaccess" className="block px-6 py-2 hover:bg-gray-50">Open Access</Link>
                  {/* Track paper — opens login if not signed in, goes to my-papers if signed in */}
                  <button
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      handleTrackPaper(e);
                    }}
                    className="block w-full text-left px-6 py-2 hover:bg-gray-50"
                  >
                    Track your accepted paper
                  </button>
                </div>

                <Link href="/journal/international-journal-of-information-management/pages/Scope/author-guidelines" className="block px-3 py-2 text-blue-700 hover:underline md:hidden">
                  Guide for authors
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Sign In Modal */}
      {isSignInOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setIsSignInOpen(false)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Sign in to ScienceDirect</h2>
              <button onClick={() => setIsSignInOpen(false)} aria-label="Close">
                <X className="h-6 w-6 text-gray-500 hover:text-gray-700" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-800">Sign in with your account</h3>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="modal-username" className="block text-sm font-medium text-gray-700 mb-1">
                      Username
                    </label>
                    <input
                      type="text"
                      id="modal-username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      disabled={isLoading}
                      className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500 sm:text-sm disabled:bg-gray-100"
                      placeholder="Enter username"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-password" className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      id="modal-password"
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
                      'Sign in'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}