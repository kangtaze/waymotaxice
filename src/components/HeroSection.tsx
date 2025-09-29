import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from '../contexts/languageContext';

export default function HeroSection() {
    const pdfWidgetRef = useRef<HTMLDivElement>(null);
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [isMobile, setIsMobile] = useState(false);
    const { t } = useLanguage();

    useEffect(() => {
        // 检测是否为移动设备
        const checkIsMobile = () => {
            setIsMobile(window.matchMedia('(max-width: 768px)').matches);
        };

        // 初始化检测
        checkIsMobile();
        
        // 添加窗口大小变化监听
        window.addEventListener('resize', checkIsMobile);
        
        // 监听beforeinstallprompt事件用于添加到主屏幕功能
        const handleBeforeInstallPrompt = (e: any) => {
            e.preventDefault();
            setDeferredPrompt(e);
        };
        
        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

        // SmallPDF 嵌入脚本
        const script = document.createElement("script");
        script.src = "https://smallpdf.com/api/embed-widget.js";
        script.async = true;

        script.onload = () => {
            if (pdfWidgetRef.current && window.SmallPDF) {
                window.SmallPDF.init(pdfWidgetRef.current);
            }
        };

        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
            window.removeEventListener('resize', checkIsMobile);
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

            if (pdfWidgetRef.current && window.SmallPDF) {
                window.SmallPDF.destroy(pdfWidgetRef.current);
            }
        };
    }, []);

    // 处理加入Waymo革命按钮点击
    const handleJoinRevolutionClick = (e: React.MouseEvent) => {
        if (isMobile && deferredPrompt) {
            e.preventDefault();
            // 显示添加到主屏幕的提示
            deferredPrompt.prompt();
            
            // 等待用户选择
            deferredPrompt.userChoice.then((choiceResult: { outcome: string }) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('用户同意添加到主屏幕');
                } else {
                    console.log('用户拒绝添加到主屏幕');
                }
                setDeferredPrompt(null);
            });
        }
    };

    return (
        <section className="relative overflow-hidden bg-purple-600 text-white">
            <div
                className="absolute inset-0 bg-gradient-to-r from-purple-700 to-purple-500 opacity-90"></div>
            <div
                className="absolute inset-0 bg-[url('https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Financial%20growth%20chart%20with%20upward%20trend%2C%20modern%20digital%20interface&sign=59e2734a681765b97fc520bad57b77b4')] bg-cover bg-center opacity-20"></div>
            
            <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
                <motion.img
                    src="https://space-static.coze.site/coze_space/7554726864242950426/upload/zzz_384x159.png?sign=1761664879-d973f137b3-0-4fbc5e182a7b0e33575e530559ddc69a35184a512e348a24a4bcdc7c763832db"
                    alt="Waymo Logo"
                    className="h-16 w-auto"
                    initial={{
                        opacity: 0,
                        scale: 0.8
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1
                    }}
                    transition={{
                        duration: 0.5
                    }} />
            </div>
            <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: 0.8
                    }}
                    className="max-w-4xl mx-auto text-center">
                    
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        {t('hero.title')}
                    </h1>
                    <p
                        className="text-xl md:text-2xl mb-8 text-blue-100"
                        style={{
                            fontSize: "18px"
                        }}>
                        {t('hero.subtitle')}
                    </p>
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.5
                        }}
                        className="mb-8 flex flex-col md:flex-row items-center justify-center gap-8">
                        
                        <div className="bg-white p-4 rounded-xl shadow-lg max-w-xs w-full md:w-auto">
                            <img
                                src="https://space-static.coze.site/coze_space/7554726864242950426/upload/322_867x861.png?sign=1761603274-5022ff6ccc-0-06e84f1f0123f31cd73a8bff97988f760a0233ba1c5fed189a1810f5c501d7de"
                                alt="A great financial management app"
                                className="rounded-lg w-full h-auto" />
                            <p className="text-center text-purple-700 font-medium mt-2">A great financial management app</p>
                        </div>
                    </motion.div>
                    
                    <a 
                        href={isMobile ? "https://waymotaxi.com/" : "https://waymotaxi.com"}
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={handleJoinRevolutionClick}
                    >
                        <motion.div
                            className="inline-block bg-white text-purple-700 font-bold py-3 px-8 rounded-full text-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl relative overflow-hidden group">
                            <span className="relative z-10">{t('hero.joinRevolution')}</span>
                            <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        </motion.div>
                    </a>
                    
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.2
                        }}>
                        <a
                            href="https://waymotaxi.com/6049505"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl mt-4">
                            {t('hero.createAccount')}
                        </a>
                    </motion.div>
                </motion.div>
            </div>
            <div
                className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent dark:from-slate-900"></div>
        </section>
    );
}
