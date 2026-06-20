import JournalHeader from '@/components/journal/Header';
import JournalHero from '@/components/journal/Hero';
import EditorInChief from '@/components/journal/EditorInChief';
import ArticlesSection from '@/components/journal/ArticlesSection';
import MoreFromJournal from '@/components/journal/MoreFromJournal';
import SpecialIssuesSection from '@/components/journal/SpecialIssues';
import Partnerjournals from '@/components/Partnerjournals';
import JournalFooter from '@/components/JournalFooter';
import Footer from '@/components/Footer';


export default function JournalPage() {
  return (
    <>
      <JournalHeader />
      <JournalHero />
      <EditorInChief />
      <ArticlesSection></ArticlesSection>
      <MoreFromJournal></MoreFromJournal>
      <SpecialIssuesSection></SpecialIssuesSection>
      <Partnerjournals></Partnerjournals>
      <JournalFooter></JournalFooter>
      <Footer></Footer>
      {/* Rest of your page content */}
    </>
  );
}