import HeroSection from '@/components/HeroSection';
import InvestmentTiers from '@/components/InvestmentTiers';
import PlatformAdvantages from '@/components/PlatformAdvantages';
import ContactSection from '@/components/ContactSection';
import CodeRelationshipAnalysis from '@/components/CodeRelationshipAnalysis';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 text-slate-900 dark:text-slate-100">
      {/* Language Switcher in Top Right Corner */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>
      
      <HeroSection />
      <InvestmentTiers />
      <PlatformAdvantages />
      <ContactSection />
      {/* Code Relationship Analysis Section */}
      <CodeRelationshipAnalysis />
    </div>
  );
}