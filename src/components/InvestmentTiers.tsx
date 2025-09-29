import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/languageContext';

// 投资等级数据
const investmentTiers = [
  { level: 1, invest: "21 USDT", daily: "3 USDT" },
  { level: 2, invest: "98 USDT", daily: "14 USDT" },
  { level: 3, invest: "298 USDT", daily: "43 USDT" },
  { level: 4, invest: "598 USDT", daily: "88 USDT" },
  { level: 5, invest: "1,198 USDT", daily: "180 USDT" },
  { level: 6, invest: "2,998 USDT", daily: "462 USDT" },
  { level: 7, invest: "5,998 USDT", daily: "1,000 USDT" },
  { level: 8, invest: "12,000 USDT", daily: "2,640 USDT" },
  { level: 9, invest: "25,000 USDT", daily: "5,000 USDT" },
  { level: 10, invest: "50,000 USDT", daily: "12,500 USDT" },
];

export default function InvestmentTiers() {
  const { t } = useLanguage();
  
  return (
    <section className="py-16 md:py-24 container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('investment.title')}</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {t('investment.subtitle')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {investmentTiers.map((tier) => (
          <motion.div 
            key={tier.level}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-slate-100 dark:border-slate-700"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: tier.level * 0.05 }}
            viewport={{ once: true }}
          >
              <div className="bg-purple-600 text-white p-4 text-center">
               <h3 className="font-bold text-xl">VIP {tier.level}</h3>
             </div>
            <div className="p-6 text-center">
              <div className="mb-4">
                <p className="text-sm text-slate-500 dark:text-slate-400">Investment Amount</p>
               <p className="text-2xl font-bold text-purple-700 dark:text-purple-400">{tier.invest}</p>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
                <p className="text-sm text-slate-500 dark:text-slate-400">Daily Earnings</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{tier.daily}</p>
               </div>
                <a href="https://waymotaxi.com" target="_blank" rel="noopener noreferrer">
                 <button className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                  {t('investment.investNow')}
                 </button>
                </a>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
         <p className="text-xl font-bold text-purple-700 dark:text-purple-400 italic">
          {t('investment.quote')}
         </p>
      </div>
    </section>
  );
}