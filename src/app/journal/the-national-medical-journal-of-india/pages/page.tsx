import JournalHeader from '@/components/journal/Header';
import JournalHero from '@/components/journal/Hero';
import ArticlesSection from '@/components/journal/ArticlesSection';
import MoreFromJournal from '@/components/journal/MoreFromJournal';
import SpecialIssuesSection from '@/components/journal/SpecialIssues';
import Partnerjournals from '@/components/Partnerjournals';
import JournalFooter from '@/components/JournalFooter';
import Footer from '@/components/Footer';


export default function JournalPage() {
  return (
    <div className="journal-page">
      <JournalHeader />
      <JournalHero />
      <ArticlesSection />
      <MoreFromJournal />
      <SpecialIssuesSection />
      <Partnerjournals />
      <JournalFooter />
      <Footer />
    </div>
  );
}
