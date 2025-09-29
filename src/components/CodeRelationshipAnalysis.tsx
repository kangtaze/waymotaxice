function OverviewSection() {
    return (
        <motion.div
            initial={{
                opacity: 0
            }}
            animate={{
                opacity: 1
            }}
            transition={{
                duration: 0.5
            }}>
            <h3 className="text-2xl font-bold mb-6">Project Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Technology Stack</h4>
                    <ul className="space-y-2">
                        <li className="flex items-center">
                            <i className="fa-brands fa-react text-blue-500 mr-2"></i>
                            <span>React 18+</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fa-brands fa-js text-yellow-500 mr-2"></i>
                            <span>TypeScript</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fa-brands fa-css3-alt text-blue-400 mr-2"></i>
                            <span>Tailwind CSS</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fa-solid fa-bolt text-orange-500 mr-2"></i>
                            <span>Vite</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fa-solid fa-chart-line text-green-500 mr-2"></i>
                            <span>Recharts</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fa-solid fa-laptop-code text-purple-500 mr-2"></i>
                            <span>Framer Motion</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fa-solid fa-comment-dots text-red-500 mr-2"></i>
                            <span>Sonner</span>
                        </li>
                    </ul>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Project Structure</h4>
                    <ul className="space-y-2">
                        <li className="flex items-start">
                            <i className="fa-solid fa-folder text-yellow-600 mr-2 mt-1"></i>
                            <span><strong>src/</strong>- Main source code directory</span>
                        </li>
                        <li className="flex items-start pl-6">
                            <i className="fa-solid fa-file-code text-blue-600 mr-2 mt-1"></i>
                            <span><strong>components/</strong>- Reusable UI components</span>
                        </li>
                        <li className="flex items-start pl-6">
                            <i className="fa-solid fa-file-code text-blue-600 mr-2 mt-1"></i>
                            <span><strong>pages/</strong>- Page components for routing</span>
                        </li>
                        <li className="flex items-start pl-6">
                            <i className="fa-solid fa-file-code text-blue-600 mr-2 mt-1"></i>
                            <span><strong>contexts/</strong>- React Context API for state management</span>
                        </li>
                        <li className="flex items-start pl-6">
                            <i className="fa-solid fa-file-code text-blue-600 mr-2 mt-1"></i>
                            <span><strong>hooks/</strong>- Custom React hooks</span>
                        </li>
                        <li className="flex items-start">
                            <i className="fa-solid fa-folder text-yellow-600 mr-2 mt-1"></i>
                            <span><strong>public/</strong>- Static assets and PWA files</span>
                        </li>
                        <li className="flex items-start">
                            <i className="fa-solid fa-file-code text-green-600 mr-2 mt-1"></i>
                            <span><strong>index.html</strong>- HTML entry point with PWA configuration</span>
                        </li>
                    </ul>
                </div>
            </div>
        </motion.div>
    );
}

function ComponentsSection() {
    return (
        <motion.div
            initial={{
                opacity: 0
            }}
            animate={{
                opacity: 1
            }}
            transition={{
                duration: 0.5
            }}>
            <h3 className="text-2xl font-bold mb-6">Component Relationships</h3>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md mb-6">
                <h4
                    className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Component Hierarchy</h4>
                <div className="overflow-x-auto">
                    <div className="min-w-[600px]">
                        <div className="flex justify-center mb-6">
                            <div className="bg-purple-600 text-white p-4 rounded-lg shadow-lg">
                                <h5 className="font-bold">App.tsx</h5>
                                <p className="text-sm opacity-80">Root Component</p>
                            </div>
                        </div>
                        <div className="flex justify-center gap-16 mb-8">
                            <div className="bg-blue-500 text-white p-4 rounded-lg shadow-lg">
                                <h5 className="font-bold">Home.tsx</h5>
                                <p className="text-sm opacity-80">Home Page</p>
                            </div>
                            <div className="bg-blue-500 text-white p-4 rounded-lg shadow-lg">
                                <h5 className="font-bold">Register.tsx</h5>
                                <p className="text-sm opacity-80">Registration Page</p>
                            </div>
                            <div className="bg-blue-500 text-white p-4 rounded-lg shadow-lg">
                                <h5 className="font-bold">Admin.tsx</h5>
                                <p className="text-sm opacity-80">Admin Dashboard</p>
                            </div>
                        </div>
                        <div className="flex justify-center gap-4 mb-4">
                            <div className="relative">
                                <div
                                    className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600 transform -translate-x-1/2"
                                    style={{
                                        height: "40px"
                                    }}></div>
                            </div>
                        </div>
                        <div className="flex justify-center gap-4 flex-wrap">
                            <div className="bg-green-500 text-white p-3 rounded-lg shadow-md">
                                <h5 className="font-bold text-sm">HeroSection</h5>
                            </div>
                            <div className="bg-green-500 text-white p-3 rounded-lg shadow-md">
                                <h5 className="font-bold text-sm">InvestmentTiers</h5>
                            </div>
                            <div className="bg-green-500 text-white p-3 rounded-lg shadow-md">
                                <h5 className="font-bold text-sm">PlatformAdvantages</h5>
                            </div>
                            <div className="bg-green-500 text-white p-3 rounded-lg shadow-md">
                                <h5 className="font-bold text-sm">ContactSection</h5>
                            </div>
                            <div className="bg-green-500 text-white p-3 rounded-lg shadow-md">
                                <h5 className="font-bold text-sm">TelegramFloatingButton</h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                <h4
                    className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Key Dependencies</h4>
                <ul className="space-y-3">
                    <li className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <strong>Home.tsx</strong>depends on <span className="text-purple-600">HeroSection, InvestmentTiers, PlatformAdvantages, ContactSection</span>
                    </li>
                    <li className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <strong>App.tsx</strong>depends on <span className="text-purple-600">Home, Register, AdminDashboard, TelegramFloatingButton, AuthContext</span>
                    </li>
                    <li className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <strong>HeroSection</strong>depends on <span className="text-purple-600">framer-motion, react-router-dom</span>and interacts with PWA features
                                  </li>
                    <li className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <strong>Admin.tsx</strong>depends on <span className="text-purple-600">framer-motion, recharts, sonner</span>for data visualization and UI
                                  </li>
                    <li className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <strong>Register.tsx</strong>depends on <span className="text-purple-600">zod, sonner</span>for form validation and notifications
                                  </li>
                </ul>
            </div>
        </motion.div>
    );
}

function RoutesSection() {
    return (
        <motion.div
            initial={{
                opacity: 0
            }}
            animate={{
                opacity: 1
            }}
            transition={{
                duration: 0.5
            }}>
            <h3 className="text-2xl font-bold mb-6">Routing Configuration</h3>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md mb-6">
                <h4
                    className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Route Structure</h4>
                <pre
                    className="bg-slate-100 dark:bg-slate-700 p-4 rounded-lg overflow-x-auto text-sm">
                    {`// App.tsx - Routing Configuration
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/register" element={<Register />} />
  <Route path="/login" element={/* Coming Soon */} />
  <Route path="/other" element={/* Coming Soon */} />
  <Route path="/admin" element={<AdminDashboard />} />
</Routes>`}
                </pre>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                <h4
                    className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Navigation Flow</h4>
                <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <div
                            className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">1</div>
                        <div className="flex-1 bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">User visits <span className="font-semibold">"/"</span>→ Loads Home page with HeroSection, InvestmentTiers, etc.
                                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div
                            className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">2</div>
                        <div className="flex-1 bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">User clicks "Create Free Account" → Navigates to <span className="font-semibold">"/register"</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div
                            className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">3</div>
                        <div className="flex-1 bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">Admin accesses <span className="font-semibold">"/admin"</span>→ Login screen → Successful login shows dashboard
                                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div
                            className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">4</div>
                        <div className="flex-1 bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">External links in components direct to <span className="font-semibold">https://waymotaxi.com</span>for registration and other actions
                                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function StateManagementSection() {
    return (
        <motion.div
            initial={{
                opacity: 0
            }}
            animate={{
                opacity: 1
            }}
            transition={{
                duration: 0.5
            }}>
            <h3 className="text-2xl font-bold mb-6">State Management & Data Flow</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Context API</h4>
                    <div className="mb-4">
                        <strong>authContext.ts</strong>provides authentication state throughout the app:
                                  </div>
                    <pre
                        className="bg-slate-100 dark:bg-slate-700 p-4 rounded-lg overflow-x-auto text-sm mb-4">
                        {`const AuthContext = createContext({
  isAuthenticated: false,
  setIsAuthenticated: (value: boolean) => {},
  logout: () => {},
});`}
                    </pre>
                    <p className="text-slate-600 dark:text-slate-300">Used in App.tsx to wrap the entire application and provide auth state to components
                                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Local Storage</h4>
                    <div className="space-y-4">
                        <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                            <strong>Admin Authentication:</strong> <code>adminLoggedIn</code>flag stores login state
                                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                            <strong>Theme Preference:</strong> <code>theme</code>stores user's light/dark mode preference
                                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                            <strong>PWA Installation:</strong> <code>waymo_app_installed</code>and <code>waymo_install_attempts</code>track PWA status
                                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                <h4
                    className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Component State</h4>
                <div className="overflow-x-auto">
                    <table
                        className="min-w-full bg-white dark:bg-slate-800 rounded-lg overflow-hidden">
                        <thead className="bg-slate-100 dark:bg-slate-700">
                            <tr>
                                <th className="px-4 py-2 text-left">Component</th>
                                <th className="px-4 py-2 text-left">State Variables</th>
                                <th className="px-4 py-2 text-left">Purpose</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            <tr>
                                <td className="px-4 py-3 font-medium">Admin.tsx</td>
                                <td className="px-4 py-3">isLoggedIn, username, password</td>
                                <td className="px-4 py-3">Manage admin login state and form data</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-medium">Register.tsx</td>
                                <td className="px-4 py-3">formData, showPassword, isLoading</td>
                                <td className="px-4 py-3">Manage registration form data and UI state</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-medium">HeroSection.tsx</td>
                                <td className="px-4 py-3">deferredPrompt, isMobile</td>
                                <td className="px-4 py-3">Handle PWA installation prompt and device detection</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
}

function FeaturesSection() {
    return (
        <motion.div
            initial={{
                opacity: 0
            }}
            animate={{
                opacity: 1
            }}
            transition={{
                duration: 0.5
            }}>
            <h3 className="text-2xl font-bold mb-6">Core Features Implementation</h3>
            <div className="space-y-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">
                        <i className="fa-solid fa-landmark mr-2"></i>Investment Platform
                                  </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h5 className="font-bold mb-2">Key Components:</h5>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>InvestmentTiers.tsx - Shows different investment levels and returns</li>
                                <li>PlatformAdvantages.tsx - Highlights platform benefits</li>
                                <li>HeroSection.tsx - Main landing page with call-to-action</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold mb-2">Data Flow:</h5>
                            <p className="text-slate-600 dark:text-slate-300">Static investment tier data is defined within InvestmentTiers component.
                                                User interactions redirect to external URLs (waymotaxi.com) for actual investment actions.
                                              </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">
                        <i className="fa-solid fa-user-plus mr-2"></i>User Registration
                                  </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h5 className="font-bold mb-2">Implementation:</h5>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Register.tsx handles form validation using Zod</li>
                                <li>Form data is collected and submitted via API call</li>
                                <li>Sonner notifications provide user feedback</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold mb-2">External Integration:</h5>
                            <p className="text-slate-600 dark:text-slate-300">Form submissions are sent to https://waymotaxi.com/6049505.
                                                The component includes validation for email, passwords, referral code, and Telegram username.
                                              </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">
                        <i className="fa-solid fa-chart-pie mr-2"></i>Admin Dashboard
                                  </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h5 className="font-bold mb-2">Key Features:</h5>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Admin login with local storage persistence</li>
                                <li>Dashboard statistics with animated cards</li>
                                <li>Data visualization using Recharts</li>
                                <li>User management table</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold mb-2">Technologies Used:</h5>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>framer-motion for animations</li>
                                <li>recharts for LineChart and AreaChart</li>
                                <li>sonner for notifications</li>
                                <li>Local storage for authentication</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function PwaSection() {
    return (
        <motion.div
            initial={{
                opacity: 0
            }}
            animate={{
                opacity: 1
            }}
            transition={{
                duration: 0.5
            }}>
            <h3 className="text-2xl font-bold mb-6">Progressive Web App (PWA) Implementation</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">
                        <i className="fa-solid fa-file-code mr-2"></i>Configuration Files
                                  </h4>
                    <ul className="space-y-3">
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">
                            <strong>index.html</strong>- PWA meta tags and manifest reference
                                        </li>
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">
                            <strong>public/manifest.json</strong>- App metadata for PWA
                                        </li>
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">
                            <strong>Inline manifest</strong>- Backup manifest in index.html
                                        </li>
                    </ul>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">
                        <i className="fa-solid fa-mobile-screen mr-2"></i>Mobile Detection
                                  </h4>
                    <ul className="space-y-3">
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">User-Agent detection in index.html
                                        </li>
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">Media queries in HeroSection.tsx
                                        </li>
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">Standalone mode detection
                                        </li>
                    </ul>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                    <h4
                        className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">
                        <i className="fa-solid fa-download mr-2"></i>Installation Flow
                                  </h4>
                    <ul className="space-y-3">
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">beforeinstallprompt event capture
                                        </li>
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">Deferred prompt storage and triggering
                                        </li>
                        <li className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">User choice handling
                                        </li>
                    </ul>
                </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                <h4
                    className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">PWA Integration Points</h4>
                <div className="space-y-4">
                    <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <h5 className="font-bold mb-2">1. HeroSection.tsx</h5>
                        <p className="text-slate-600 dark:text-slate-300 mb-2">Implements mobile detection and handles the "Join the Waymo Revolution!" button click to trigger PWA installation prompt.
                                        </p>
                        <pre
                            className="bg-slate-200 dark:bg-slate-600 p-3 rounded-lg text-sm overflow-x-auto">
                            {`// PWA related code in HeroSection
const handleJoinRevolutionClick = (e: React.MouseEvent) => {
  if (isMobile && deferredPrompt) {
    e.preventDefault();
    // 显示添加到主屏幕的提示
    deferredPrompt.prompt();
    // ...
  }
}`}
                        </pre>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <h5 className="font-bold mb-2">2. index.html Script</h5>
                        <p className="text-slate-600 dark:text-slate-300 mb-2">Contains extensive PWA initialization code, including service worker registration, installation prompt handling, and app state management.
                                        </p>
                        <pre
                            className="bg-slate-200 dark:bg-slate-600 p-3 rounded-lg text-sm overflow-x-auto">
                            {`// PWA initialization in index.html
function initPWA() {
  // 注册Service Worker
  registerServiceWorker();
  // 监听安装提示事件
  setupInstallPromptListener();
  // 检查应用是否已安装
  checkIfAppIsInstalled();
  // ...
}`}
                        </pre>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <h5 className="font-bold mb-2">3. Manifest Configuration</h5>
                        <p className="text-slate-600 dark:text-slate-300 mb-2">Duplicate manifest configurations - one external (public/manifest.json) and one inline in index.html for redundancy.
                                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm font-medium mb-1">External Manifest:</p>
                                <pre
                                    className="bg-slate-200 dark:bg-slate-600 p-2 rounded-lg text-xs overflow-x-auto">
                                    {`"name": "Waymo Taxi",
"short_name": "Waymo",
"start_url": "https://waymotaxi.com/"`}
                                </pre>
                            </div>
                            <div>
                                <p className="text-sm font-medium mb-1">Inline Manifest:</p>
                                <pre
                                    className="bg-slate-200 dark:bg-slate-600 p-2 rounded-lg text-xs overflow-x-auto">
                                    {`"name": "Waymo Taxi",
"short_name": "Waymo",
"start_url": "/"`}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function CodeRelationshipAnalysis() {
    const [activeSection, setActiveSection] = useState("overview");
    return <></>;
}