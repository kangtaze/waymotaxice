import { motion } from 'framer-motion';

export default function TelegramFloatingButton() {
  return (
    <motion.a
      href="https://t.me/Waymo_Support"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.1, boxShadow: '0 10px 25px -5px rgba(124, 58, 237, 0.4)' }}
      whileTap={{ scale: 0.95 }}
    >
      <i className="fa-brands fa-telegram text-2xl"></i>
    </motion.a>
  );
}