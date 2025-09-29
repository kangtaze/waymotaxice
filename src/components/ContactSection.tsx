import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/languageContext';

export default function ContactSection() {
  const { t } = useLanguage();
  
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
         <div className="max-w-3xl mx-auto bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-6">{t('contact.title')}</h2>
            <p className="text-xl mb-8 text-blue-100">
              {t('contact.subtitle')}
            </p>
            
            <div className="mb-8"><h3 className="text-xl font-bold mb-4">{t('contact.moreInfo')}</h3>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg p-4 w-fit">
                <i className="fa-solid fa-user-tie mr-3 text-xl"></i>
                <span className="font-bold text-lg">@Waymo_Support</span>
              </div>
            </div>
            
             <a href="https://t.me/Waymo_Support" target="_blank" rel="noopener noreferrer">
              <motion.button 
               className="bg-white text-purple-700 font-bold py-3 px-8 rounded-full text-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                {t('contact.investToday')}
              </motion.button>
            </a>
          </div>
        </div>
        
        <div className="mt-12 text-center text-slate-500 dark:text-slate-400 text-sm">
          <p>{t('contact.footer1')}</p>
          <p className="mt-2">{t('contact.footer2')}</p>
          <p className="mt-2">{t('contact.footer3')}</p>
        </div>
      </div>
    </section>
  );
}