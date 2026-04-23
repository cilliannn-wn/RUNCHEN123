/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  History, 
  Box, 
  MapPin, 
  QrCode, 
  ArrowRightLeft, 
  Home, 
  Waves,
  LayoutGrid,
  Info
} from 'lucide-react';

// --- Global Image Configuration (替换这里的 URL 即可更换图片) ---
const ASSETS = {
  // 首页大图
  HERO_IMAGE: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/haibao11.jpg',
  
  // 润宸实拍案例图 (四张)
  RUNCHEN_CASES: [
    { id: 1, url: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/样板1.jpg', title: '现代极简嵌入式厨房' },
    { id: 2, url: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/样板2.jpg', title: '智能联动厨电组合' },
    { id: 3, url: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/样板3.jpg', title: '智感一体式家电布局' },
    { id: 4, url: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/样板4.jpg', title: '高定品质生活空间' },
  ],

  // 前后对比图 (毛坯图 & 智装图)
  BEFORE_IMAGE: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/装修后.jpg',
  AFTER_IMAGE: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/装修前.jpg',

  // 嵌入式家电展示图 (四张)
  EMBEDDED_GALLERY: [
    { id: 1, url: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/qianbing.jpg', title: '智能嵌入式冰箱' },
    { id: 2, url: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/xiwanji.jpg', title: '嵌入式洗碗机集成' },
    { id: 3, url: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/zhengkao.jpg', title: '专业嵌入式蒸烤箱' },
    { id: 4, url: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/quanfm.jpg', title: '全集成厨电美学' },
  ],

  // 门店形象照片
  STORE_PHOTO: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/门头.jpg',
  
  // 扫码留资二维码 (占位符)
  QR_CODE: 'https://raw.githubusercontent.com/cilliannn-wn/potential-octo-waddle/main/run1.jpg', // 如果有实际二维码URL可填入
};

// --- Constants & Data ---

const HISTORY_MILESTONES = [
  { year: '1847', event: '维尔纳·冯·西门子创立西门子' },
  { year: '1920s', event: '推出首款家用洗衣机' },
  { year: '1960s', event: '引领嵌入式家电革命' },
  { year: 'Today', event: '智感交互，定义未来生活' },
];

const EMBEDDED_BENEFITS = [
  { icon: <LayoutGrid className="w-6 h-6" />, title: '空间极致利用', content: '完美融合橱柜，释放更多生活空间。' },
  { icon: <Box className="w-6 h-6" />, title: '视觉高度统一', content: '消除视觉杂乱，打造整体家居美学。' },
  { icon: <Info className="w-6 h-6" />, title: '易于清洁维护', content: '无缝连接，减少卫生死角。' },
];

// --- Components ---

const ImageSwiper = ({ images, autoPlay = true, aspectRatio = 'aspect-[4/3]' }: { 
  images: { id: number, url: string, title: string }[], 
  autoPlay?: boolean,
  aspectRatio?: string 
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [autoPlay, images.length]);

  return (
    <div className={`relative w-full ${aspectRatio} overflow-hidden rounded-2xl shadow-2xl mx-auto max-w-lg`}>
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index].url}
          alt={images[index].title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </AnimatePresence>
      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
        <motion.h3 
          key={`title-${index}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white text-xl font-medium"
        >
          {images[index].title}
        </motion.h3>
        <div className="flex gap-2 mt-4">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-[#81D8D0]' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
      <button 
        onClick={() => setIndex((prev) => (prev - 1 + images.length) % images.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={() => setIndex((prev) => (prev + 1) % images.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};

const BeforeAfter = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl cursor-ew-resize select-none shadow-xl"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img 
        src={ASSETS.BEFORE_IMAGE} 
        alt="Before" 
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img 
          src={ASSETS.AFTER_IMAGE} 
          alt="After" 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      
      {/* Slider Line */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#81D8D0] border-2 border-white flex items-center justify-center shadow-lg">
          <ArrowRightLeft className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="absolute top-4 left-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded text-white text-sm">毛坯待装</div>
      <div className="absolute top-4 right-4 px-3 py-1 bg-[#81D8D0] backdrop-blur-md rounded text-white text-sm">西门子智装</div>
    </div>
  );
};

export default function App() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'hero',
      content: (
        <motion.div 
          className="relative min-h-[70vh] flex flex-col items-center justify-center pt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-[#81D8D0]/30 -translate-x-4 -translate-y-4" />
          <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-[#81D8D0]/30 translate-x-4 translate-y-4" />

          <div className="relative z-10 w-full space-y-12">
            <div className="text-center space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-block px-4 py-1 border border-[#81D8D0] rounded-full text-[#81D8D0] text-xs font-bold tracking-[0.2em] uppercase"
              >
                Siemens × Runchen Garden
              </motion.div>
              
              <motion.h1 
                className="text-6xl md:text-8xl font-black text-[#81D8D0] leading-[0.9] tracking-tighter uppercase"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                华润·润宸 <br />
                <span className="font-light italic">Living Quality</span>
              </motion.h1>

              <motion.p 
                className="text-[#81D8D0] opacity-80 max-w-xl mx-auto text-lg leading-relaxed font-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                西门子家电走进苏州润宸精装社区 <br />
                为您呈现极致美学与智能科技的完美融合
              </motion.p>
            </div>

            <motion.div 
              className="relative aspect-[4/3] w-full max-w-3xl mx-auto rounded-lg overflow-hidden shadow-[0_40px_100px_-20px_rgba(129,216,208,0.3)] group"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <img 
                src={ASSETS.HERO_IMAGE || 'https://picsum.photos/seed/siemens-hero/1200/900'} 
                alt="Main Presentation" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 border-[16px] border-white/10 pointer-events-none" />
              <div className="absolute bottom-6 right-6">
                <div className="bg-[#81D8D0] text-white p-4 rounded-full shadow-xl">
                  <span className="text-[10px] font-bold tracking-widest uppercase block text-center">Since</span>
                  <span className="text-xl font-black block leading-none">1847</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )
    },
    {
      id: 'cases',
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Home className="text-[#81D8D0] w-8 h-8" />
            <h2 className="text-3xl font-semibold text-[#81D8D0]">润宸案例实拍</h2>
          </div>
          <ImageSwiper images={ASSETS.RUNCHEN_CASES} aspectRatio="aspect-[3/4]" />
        </div>
      )
    },
    {
      id: 'compare',
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <ArrowRightLeft className="text-[#81D8D0] w-8 h-8" />
            <h2 className="text-3xl font-semibold text-[#81D8D0]">空间焕新对比</h2>
          </div>
          <BeforeAfter />
          <p className="text-center text-[#81D8D0] italic opacity-80">滑动中间条查看装配前后对比效果</p>
        </div>
      )
    },
    {
      id: 'history',
      content: (
        <div className="space-y-12 py-8">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <History className="text-[#81D8D0] w-8 h-8" />
              <h2 className="text-3xl font-semibold text-[#81D8D0]">品牌发展历程</h2>
            </div>
            <div className="relative pl-8 border-l-2 border-[#81D8D0]/20 space-y-8">
              {HISTORY_MILESTONES.map((item, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-[#81D8D0] border-4 border-white shadow-sm" />
                  <span className="text-[#81D8D0] font-bold text-lg">{item.year}</span>
                  <p className="text-[#81D8D0] mt-1">{item.event}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Box className="text-[#81D8D0] w-8 h-8" />
              <h2 className="text-3xl font-semibold text-[#81D8D0]">嵌入式家电四大优势</h2>
            </div>
            <ImageSwiper images={ASSETS.EMBEDDED_GALLERY} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EMBEDDED_BENEFITS.map((benefit, i) => (
                <div key={i} className="p-6 bg-white rounded-2xl shadow-sm border border-[#81D8D0]/10 hover:shadow-md transition-shadow">
                  <div className="text-[#81D8D0] mb-4">{benefit.icon}</div>
                  <h4 className="font-bold text-[#81D8D0] mb-2">{benefit.title}</h4>
                  <p className="text-sm text-[#81D8D0] opacity-70">{benefit.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'store',
      content: (
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-4xl font-bold text-[#81D8D0]">诚邀品鉴</h2>
            <p className="text-[#81D8D0] opacity-80">润宸业主专属进店礼遇</p>
          </div>
          
          <div className="group relative overflow-hidden rounded-3xl shadow-xl aspect-[4/3] bg-gray-100">
            <img 
              src={ASSETS.STORE_PHOTO} 
              alt="Siemens Showroom" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-[#81D8D0] shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-[#81D8D0]">苏州园区红星美凯龙一号店</h3>
                  <p className="opacity-80 text-[#81D8D0]">四楼西门子家电旗舰展厅</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-white to-[#81D8D0]/10 rounded-[2.5rem] p-10 shadow-2xl border border-[#81D8D0]/20 flex flex-col md:flex-row items-center gap-12 group">
            {/* Background Decorative Circles */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#81D8D0]/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#81D8D0]/10 rounded-full blur-3xl" />

            <div className="relative z-10 flex-1 space-y-6">
              <div className="space-y-2">
                <span className="text-[#81D8D0] font-bold tracking-widest text-xs uppercase">VIP Service</span>
                <h3 className="text-3xl font-black text-[#81D8D0] leading-tight">即刻扫码预约 <br />尊享专属顾问服务</h3>
              </div>
              <p className="text-[#81D8D0]/80 leading-relaxed font-light">
                不仅是家电，更是为您量身定制的 <br />
                <span className="font-bold">润宸户型专属设计方案</span> 
              </p>
              <div className="flex flex-wrap gap-3">
                {['专业方案', '内供折扣', '智感体验'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/50 backdrop-blur-sm border border-[#81D8D0]/20 rounded-full text-[10px] font-bold text-[#81D8D0]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <div className="absolute -inset-6 bg-[#81D8D0]/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(129,216,208,0.2)] border border-[#81D8D0]/10 flex flex-col items-center gap-4">
                <div className="relative w-48 h-48 bg-[#FDFDFF] rounded-xl flex items-center justify-center p-2 border-4 border-[#81D8D0]/5">
                  {ASSETS.QR_CODE ? (
                    <img 
                      src={ASSETS.QR_CODE} 
                      alt="QR Code" 
                      className="w-full h-full object-contain" 
                      referrerPolicy="no-referrer" 
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-gray-300">
                      <QrCode className="w-20 h-20" />
                      <span className="text-[10px] font-medium animate-pulse">等待二维码上传...</span>
                    </div>
                  )}
                  
                  {/* Corners for scanner effect */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#81D8D0] rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#81D8D0] rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#81D8D0] rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#81D8D0] rounded-br-lg" />
                </div>
                <div className="text-center">
                  <span className="text-xs font-black text-[#81D8D0] tracking-tighter">SCAN TO DISCOVER</span>
                  <p className="text-[10px] text-gray-400 mt-0.5">苏州园区红星美凯龙旗舰店</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFF] text-gray-900 font-sans selection:bg-[#81D8D0] selection:text-white">
      {/* Navigation Rail */}
      <nav className="fixed left-0 top-0 bottom-0 w-20 hidden lg:flex flex-col items-center justify-center gap-8 bg-white border-r border-[#81D8D0]/10 z-50">
        <div className="absolute top-8 p-4">
          <div className="w-8 h-8 rounded bg-[#81D8D0] flex items-center justify-center">
            <span className="text-white text-[10px] font-black">S</span>
          </div>
        </div>
        
        <div className="flex flex-col gap-4">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === activeStep ? 'h-8 bg-[#81D8D0]' : 'bg-gray-200 hover:bg-[#81D8D0]'
              }`}
            />
          ))}
        </div>
      </nav>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-xl border-b border-[#81D8D0]/10 z-40 lg:left-20">
        <div className="max-w-4xl mx-auto h-full flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#81D8D0] text-xl tracking-tighter">SIEMENS</span>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setActiveStep(steps.length - 1)}
              className="bg-[#81D8D0] text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-[#81D8D0]/20 hover:scale-105 active:scale-95 transition-all"
            >
              预约进店
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-32 px-6 lg:pl-48">
        <div className="max-w-4xl mx-auto min-h-[70vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              className="w-full"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {steps[activeStep].content}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 h-24 bg-white/100 border-t border-[#81D8D0]/10 z-40 lg:left-20">
        <div className="max-w-4xl mx-auto h-full flex items-center justify-between px-6">
          <button 
            disabled={activeStep === 0}
            onClick={() => setActiveStep(prev => prev - 1)}
            className="flex items-center gap-2 text-[#81D8D0] opacity-50 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-100 transition-opacity"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline font-medium text-sm">上一步</span>
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-[#81D8D0] font-bold">{String(activeStep + 1).padStart(2, '0')}</span>
            <div className="w-12 h-px bg-[#81D8D0]/20" />
            <span className="text-[#81D8D0] opacity-30">{String(steps.length).padStart(2, '0')}</span>
          </div>

          <button 
            disabled={activeStep === steps.length - 1}
            onClick={() => setActiveStep(prev => prev + 1)}
            className="flex items-center gap-2 text-[#81D8D0] disabled:opacity-30 disabled:cursor-not-allowed font-bold"
          >
            <span className="hidden sm:inline text-sm">下一步</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </footer>

      {/* Mobile Indicator Bar */}
      <div className="lg:hidden fixed bottom-24 left-0 right-0 flex justify-center gap-1.5 pointer-events-none z-50">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 rounded-full transition-all duration-500 ${
              i === activeStep ? 'w-8 bg-[#81D8D0]' : 'w-2 bg-gray-200'
            }`} 
          />
        ))}
      </div>
    </div>
  );
}
