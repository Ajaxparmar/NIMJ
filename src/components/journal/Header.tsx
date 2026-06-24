'use client';

import { useState } from 'react';
import { BookOpen, ChevronDown, Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const basePath = '/journal/the-national-medical-journal-of-india/pages';

export default function JournalHeader() {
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
      const result = await signIn('credentials', { username, password, redirect: false });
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
          router.push(
            sessionData?.user?.role === 'ADMIN' || sessionData?.user?.role === 'SUPER_ADMIN'
              ? '/admin/users'
              : `${basePath}/my-papers`,
          );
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

  const handleTrackPaper = () => {
    if (session) router.push(`${basePath}/my-papers`);
    else setIsSignInOpen(true);
  };

  const menuGroups = [
    {
      label: 'Articles & Issues',
      links: [
        ['Current issue', `${basePath}/Current`],
        ['Archives', `${basePath}/Archives`],
        ['Special issues', `${basePath}/special-issues`],
      ],
    },
    {
      label: 'About',
      links: [
        ['Aims & scope', `${basePath}/About`],
        ['Editorial board', `${basePath}/Editorial`],
        ['Journal insights', `${basePath}/Insights`],
      ],
    },
    {
      label: 'Publish',
      links: [
        ['Submit your article', `${basePath}/Submit`],
        ['Guide for authors', `${basePath}/Scope/author-guidelines`],
        ['Open access', `${basePath}/Openaccess`],
      ],
    },
  ];

  return (
    <header className="relative z-40 text-white">
      <div className="bg-[#0a3455] text-white/80">
        <div className="journal-container flex min-h-9 items-center justify-between gap-4 py-2 text-xs">
          <p className="hidden sm:block">Peer-reviewed research in information management</p>
          <div className="ml-auto flex items-center gap-5">
            <Link href={`${basePath}/Support`} className="hover:text-white">Help</Link>
            {status === 'loading' ? (
              <span>Loading...</span>
            ) : session ? (
              <>
                <Link
                  href={session.user?.role === 'ADMIN' || session.user?.role === 'SUPER_ADMIN' ? '/admin/users' : `${basePath}/my-papers`}
                  className="hover:text-white"
                >
                  {session.user?.email || session.user?.name || 'My account'}
                </Link>
                <button onClick={handleLogout} className="hover:text-white">Sign out</button>
              </>
            ) : (
              <button onClick={() => setIsSignInOpen(true)} className="hover:text-white">Login</button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-[#145b8f]">
        <div className="journal-container flex items-center justify-between gap-8 py-7">
          <Link href={basePath} className="flex min-w-0 items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center border border-white/40 bg-white/10">
              <BookOpen className="h-7 w-7" strokeWidth={1.5} />
            </span>
            <span className="min-w-0">
              <span className="journal-serif block text-lg font-bold leading-tight sm:text-2xl">
                The National Medical
                <span className="block">Journal of India</span>
              </span>
              <span className="mt-1 hidden text-[11px] uppercase tracking-[0.15em] text-white/70 sm:block">
                Research · Knowledge · Practice
              </span>
            </span>
          </Link>

          <div className="hidden w-72 items-center bg-[#104c78] lg:flex">
            <Search className="ml-4 h-4 w-4 text-white/65" />
            <input
              aria-label="Search in this journal"
              placeholder="Search this journal..."
              className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-white/60"
            />
          </div>
        </div>
      </div>

      <nav className="border-t border-white/15 bg-[#125482] shadow-[0_5px_18px_rgba(8,45,72,0.16)]">
        <div className="journal-container flex min-h-14 items-center">
          <button
            className="flex items-center gap-2 py-4 text-sm font-bold lg:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            Menu
          </button>

          <div className="hidden items-stretch lg:flex">
            <Link href={basePath} className="border-b-2 border-white px-4 py-4 text-sm font-bold">Home</Link>
            {menuGroups.map((group) => (
              <div key={group.label} className="group relative">
                <button className="flex items-center gap-1 px-4 py-4 text-sm font-bold text-white/90 hover:text-white">
                  {group.label}<ChevronDown className="h-3.5 w-3.5" />
                </button>
                <div className="invisible absolute left-0 top-full w-60 translate-y-1 border-t-2 border-[#145b8f] bg-white py-2 text-[#2f2925] opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {group.links.map(([label, href]) => (
                    <Link key={label} href={href} className="block px-5 py-2.5 text-sm hover:bg-[#dceaf4] hover:text-[#0d4169]">
                      {label}
                    </Link>
                  ))}
                  {group.label === 'Publish' && (
                    <button onClick={handleTrackPaper} className="block w-full px-5 py-2.5 text-left text-sm hover:bg-[#dceaf4] hover:text-[#0d4169]">
                      Track your paper
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-4">
            <button onClick={handleTrackPaper} className="hidden text-sm font-bold text-white/90 hover:text-white sm:block">
              Track paper
            </button>
            <Link href={`${basePath}/Submit`} className="bg-white px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#104c78] hover:bg-[#f2f8fc]">
              Submit article
            </Link>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="border-t border-white/15 bg-[#0d4169] lg:hidden">
            <div className="journal-container grid gap-6 py-6 sm:grid-cols-3">
              {menuGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-2 text-xs font-black uppercase tracking-widest text-white/55">{group.label}</p>
                  {group.links.map(([label, href]) => (
                    <Link key={label} href={href} onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-sm">
                      {label}
                    </Link>
                  ))}
                </div>
              ))}
              <button onClick={handleTrackPaper} className="text-left text-sm sm:hidden">Track your paper</button>
            </div>
          </div>
        )}
      </nav>

      {isSignInOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#0a3455]/70 p-4 text-[#26323a] backdrop-blur-sm" onClick={() => setIsSignInOpen(false)}>
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#b8ccd9] bg-[#fffdf9] shadow-2xl shadow-[#0a3455]/25" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between bg-gradient-to-r from-[#145b8f] to-[#0d4169] px-6 py-5 text-white">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-white/70">Member access</p>
                <h2 className="journal-serif text-2xl font-bold">Sign in</h2>
              </div>
              <button onClick={() => setIsSignInOpen(false)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleLogin} className="space-y-4 bg-gradient-to-b from-[#edf5fa] to-[#fffdf9] p-6">
              <label className="block text-sm font-bold text-[#0d4169]">
                Username
                <input value={username} onChange={(e) => setUsername(e.target.value)} disabled={isLoading} className="mt-2 block w-full rounded-lg border border-[#b8ccd9] bg-white px-3 py-2.5 font-normal text-[#26323a] outline-none transition focus:border-[#145b8f] focus:ring-4 focus:ring-[#145b8f]/15" />
              </label>
              <label className="block text-sm font-bold text-[#0d4169]">
                Password
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} className="mt-2 block w-full rounded-lg border border-[#b8ccd9] bg-white px-3 py-2.5 font-normal text-[#26323a] outline-none transition focus:border-[#145b8f] focus:ring-4 focus:ring-[#145b8f]/15" />
              </label>
              <button type="submit" disabled={isLoading} className="journal-button w-full rounded-lg disabled:opacity-60">
                {isLoading ? 'Signing in...' : 'Login'}
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
