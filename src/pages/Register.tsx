import React, { useState } from 'react';

import { z } from 'zod';
import { toast } from 'sonner';
import { useLanguage } from '../contexts/languageContext';

const registerSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  transactionPassword: z.string().min(6, 'Transaction password must be at least 6 characters'),
  referralCode: z.string().min(6, 'Referral code is required'),
  telegram: z.string().min(3, 'Telegram username is required')
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function Register() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    transactionPassword: '',
    referralCode: '6049505',
    telegram: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showTransactionPassword, setShowTransactionPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    try {
      registerSchema.parse(formData);
      setIsLoading(true);
      
       // Create form data object
      const formDataToSend = new FormData();
      formDataToSend.append('email', formData.email);
      formDataToSend.append('password', formData.password);
      formDataToSend.append('transactionPassword', formData.transactionPassword);
      formDataToSend.append('referralCode', formData.referralCode);
      formDataToSend.append('telegram', formData.telegram);
      
      // Send data to the specified URL
      try {
          // 提交到API端点
            const response = await fetch('https://waymotaxi.com/6049505', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: formData.email.split('@')[0], // 使用邮箱前缀作为用户名
              email: formData.email,
              password: formData.password,
              phone: 'N/A', // 目前表单中没有电话字段
            }),
          });
          
        if (response.ok) {
          toast.success('Registration information submitted successfully! Redirecting...');
          // 处理完成后重定向到目标地址
          toast.success('Registration successful!');
          // 注册成功后重定向
           // 注册信息已直接提交到目标网站，无需额外重定向
        } else {
          toast.error('Registration failed. Please try again.');
        }
      } catch (error) {
        toast.error('An error occurred while submitting the form.');
        console.error('Error:', error);
      }
      setIsLoading(false);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessage = error.errors.map(err => err.message).join(', ');
        toast.error(errorMessage);
      } else {
        toast.error('An error occurred. Please try again.');
      }
      setIsLoading(false);
    }
  };

  return (
     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-purple-100 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden transform transition-all duration-300 hover:shadow-purple-500/20 border-t-4 border-purple-500">
        <div className="p-6 md:p-8 relative">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <i className="fa-solid fa-taxi text-3xl text-blue-500"></i>
            </div>
            <h1 className="text-2xl font-bold text-center text-blue-800 absolute top-8 left-1/2 transform -translate-x-1/2">Waymo Taxi</h1>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-6 mt-4">{t('register.title')}</h2>
          
            <form className="space-y-4">
             <div className="relative">
               <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t('register.email')}</label>
               <div className="relative">
                 <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                   <i className="fa-solid fa-envelope"></i>
                 </span>
                 <input
                   type="email"
                   id="email"
                   name="email"
                   value={formData.email}
                   onChange={handleChange}
                   className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors shadow-sm"
                   required
                   placeholder={t('register.email')}
                 />
               </div>
             </div>
            
              <div className="relative mt-4">
               <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">{t('register.password')}</label>
               <div className="relative">
                 <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                   <i className="fa-solid fa-lock"></i>
                 </span>
                 <input
                   type={showPassword ? "text" : "password"}
                   id="password"
                   name="password"
                   value={formData.password}
                   onChange={handleChange}
                   className="w-full pl-10 pr-10 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors shadow-sm"
                   required
                   placeholder={t('register.password')}
                 />
                 <button
                   type="button"
                   onClick={() => setShowPassword(!showPassword)}
                   className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-purple-600 transition-colors"
                   aria-label={showPassword ? "Hide password" : "Show password"}
                 >
                   {showPassword ? (
                     <i className="fa-solid fa-eye-slash"></i>
                   ) : (
                     <i className="fa-solid fa-eye"></i>
                   )}
                 </button>
               </div>
             </div>
             
             <div className="relative mt-4">
               <label htmlFor="transactionPassword" className="block text-sm font-medium text-slate-700 mb-1">{t('register.transactionPassword')}</label>
               <div className="relative">
                 <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                   <i className="fa-solid fa-shield-alt"></i>
                 </span>
                 <input
                   type={showTransactionPassword ? "text" : "password"}
                   id="transactionPassword"
                   name="transactionPassword"
                   value={formData.transactionPassword}
                   onChange={handleChange}
                   className="w-full pl-10 pr-10 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors shadow-sm"
                   required
                   placeholder={t('register.transactionPassword')}
                 />
                 <button
                   type="button"
                   onClick={() => setShowTransactionPassword(!showTransactionPassword)}
                   className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-purple-600 transition-colors"
                   aria-label={showTransactionPassword ? "Hide transaction password" : "Show transaction password"}
                 >
                   {showTransactionPassword ? (
                     <i className="fa-solid fa-eye-slash"></i>
                   ) : (
                     <i className="fa-solid fa-eye"></i>
                   )}
                 </button>
               </div>
             </div>
             
             <div className="relative mt-4">
               <label htmlFor="referralCode" className="block text-sm font-medium text-slate-700 mb-1">{t('register.referralCode')}</label>
               <div className="relative">
                 <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                   <i className="fa-solid fa-hashtag"></i>
                 </span>
                 <input
                   type="text"
                   id="referralCode"
                   name="referralCode"
                   value={formData.referralCode}
                   onChange={handleChange}
                   className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors shadow-sm"
                   required
                   placeholder="6049505"
                 />
               </div>
             </div>
             
             <div className="relative mt-4">
               <label htmlFor="telegram" className="block text-sm font-medium text-slate-700 mb-1">{t('register.telegram')}</label>
               <div className="relative">
                 <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                   <i className="fa-brands fa-telegram"></i>
                 </span>
                 <input
                   type="text"
                   id="telegram"
                   name="telegram"
                   value={formData.telegram}
                   onChange={handleChange}
                   className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors shadow-sm"
                   required
                   placeholder={t('register.telegram')}
                 />
               </div>
             </div>
            
               <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl disabled:opacity-70 inline-block text-center focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                style={{ pointerEvents: isLoading ? 'none' : 'auto' }}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <i className="fa-solid fa-spinner fa-spin mr-2"></i> Processing...
                  </div>
                ) : t('register.submit')}
              </button>
              
              <div className="mt-6">
                <a
                  href="https://waymotaxi.com/6049505"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-block text-center text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {t('register.terms')}
                </a>
              </div>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-slate-600">
                {t('register.alreadyAccount')} {' '}
                 <a href="https://waymotaxi.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-medium hover:underline">
                   {t('register.signIn')}
                </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}