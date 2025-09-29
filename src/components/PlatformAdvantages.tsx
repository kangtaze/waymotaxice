import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/languageContext';

const advantages = [
  { 
    titleKey: "advantages.minInvest",
    descriptionKey: "advantages.desc.21usdt",
    icon: "fa-money-bill-wave"
  },
  { 
    titleKey: "advantages.withdrawals",
    descriptionKey: "advantages.desc.feefree",
    icon: "fa-arrow-down"
  },
  { 
    titleKey: "advantages.processing",
    descriptionKey: "advantages.desc.fast",
    icon: "fa-clock"
  },
  { 
    titleKey: "advantages.automatic",
    descriptionKey: "advantages.desc.available",
    icon: "fa-sync-alt"
  },
  { 
    titleKey: "advantages.bep20",
    descriptionKey: "advantages.desc.min2usdt",
    icon: "fa-wallet"
  },
  { 
    titleKey: "advantages.trc20",
    descriptionKey: "advantages.desc.min10usdt",
    icon: "fa-exchange-alt"
  },
];

export default function PlatformAdvantages() {
  const { t } = useLanguage();
  
  return (
    <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('advantages.title')}</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {t('advantages.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <motion.div 
              key={index}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-100 dark:border-slate-700 transition-all duration-300 hover:shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
               <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400">
                  <i className={`fa-solid ${advantage.icon} text-xl`}></i>
               </div>
              <h3 className="text-xl font-bold mb-2">{t(advantage.titleKey)}</h3>
              <p className="text-slate-600 dark:text-slate-300">{t(advantage.descriptionKey)}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-block bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 rounded-xl p-6 max-w-2xl">
            <p className="text-lg text-blue-800 dark:text-blue-200">
              {t('advantages.note')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}