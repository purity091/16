
import React, { useState, useRef } from 'react';
import { SlideData, InfographicPoint, ThemeConfig, PRESET_THEMES } from './types';
import SlideCanvas from './components/SlideCanvas';
import IconSelector from './components/IconSelector';
import LogoSelector from './components/LogoSelector';
import CustomizationTab from './components/CustomizationTab';
import ThemesTab from './components/ThemesTab';
import { generateSlideContent } from './services/geminiService';
import { toBlob } from 'html-to-image';
import download from 'downloadjs';
import {
  Plus, Download, Sparkles, ChevronRight, ChevronLeft,
  Trash2, Palette, Type as TypeIcon, Settings2,
  Code, Image as ImageIcon, Loader2, Upload, AlertCircle, Info
} from 'lucide-react';
import './styles/app.css';

const DEFAULT_THEME: ThemeConfig = PRESET_THEMES['كحلي المستثمر'];

const INITIAL_SLIDE: SlideData = {
  id: '1',
  backgroundImage: 'https://images.unsplash.com/photo-1590402444811-bfee29d17d82?auto=format&fit=crop&w=1080&h=1620',
  speakerImage: 'https://i.ibb.co/L9Y00C4/speaker-placeholder.png',
  logoImage: undefined,
  speakerName: 'المهندس عبد الرحمن الفضلي',
  speakerTitle: 'وزير البيئة والمياه والزراعة',
  mainTitle: 'الصين الشريك التجاري الأكبر للمملكة',
  highlightText: 'تستحوذ على 18% من إجمالي التجارة الخارجية',
  eventTitle: 'المنتدى السعودي الصيني - بكين',
  eventDate: '12 - 14 مايو 2025',
  footerLogos: [],
  customCss: '',
  theme: DEFAULT_THEME,
  points: [
    { id: 'p1', icon: 'TRADE', text: 'الأسواق الصينية من أهم الأسواق لبناء شراكات إستراتيجية مستدامة' },
    { id: 'p2', icon: 'INVESTMENT', text: 'وصول حجم التبادل إلى 107 مليارات دولار يعكس متانة العلاقات الثنائية' },
    { id: 'p3', icon: 'AGRICULTURE', text: 'الأسواق الصينية تستقبل حالياً أكثر من 20 منتجاً زراعياً سعودياً فاخراً' },
    { id: 'p4', icon: 'GROWTH', text: 'يستعرض المنتدى فرصاً استثمارية واعدة في قطاعات البيئة والمياه' },
    { id: 'p5', icon: 'STRATEGY', text: 'المنتدى يسهم في رفع سقف التبادل التجاري وتحفيز القطاع الخاص' },
    { id: 'p6', icon: 'PARTNERSHIP', text: 'ندعو الشركات السعودية للعمل على زيادة تنوع الصادرات الوطنية' },
  ]
};

type TabType = 'ai' | 'texts' | 'media' | 'themes' | 'custom';

const App: React.FC = () => {
  const [slides, setSlides] = useState<SlideData[]>([INITIAL_SLIDE]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [aiTopic, setAiTopic] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('texts');
  const slideRef = useRef<HTMLDivElement>(null);

  const currentSlide = slides[activeSlideIndex];

  const updateSlide = (updates: Partial<SlideData>) => {
    const newSlides = [...slides];
    newSlides[activeSlideIndex] = { ...currentSlide, ...updates };
    setSlides(newSlides);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'backgroundImage' | 'speakerImage' | 'logoImage') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateSlide({ [field]: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * تحويل الروابط إلى Base64 لضمان نظافة الـ Canvas وتجنب أخطاء Tainted Canvas
   */
  const convertUrlToBase64 = async (url: string): Promise<string> => {
    if (!url || url.startsWith('data:')) return url;
    try {
      const response = await fetch(url, { 
        mode: 'cors',
        credentials: 'omit'
      });
      if (!response.ok) throw new Error(`Fetch status: ${response.status}`);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("FileReader error"));
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.warn("CORS fetch failed, using fallback:", url);
      return url; 
    }
  };

  const handleDownload = async () => {
    const node = document.getElementById('infographic-slide');
    if (!node) {
      setDownloadError("لم يتم العثور على منطقة التصميم.");
      return;
    }
    
    setIsDownloading(true);
    setDownloadError(null);

    try {
      // 1. الانتظار حتى تحميل جميع الخطوط لضمان دقة النص العربي
      await document.fonts.ready;
      
      // 2. تحويل الصور يدوياً لضمان التوافق الكامل
      const images = Array.from(node.querySelectorAll('img'));
      const originalSrcs = new Map<HTMLImageElement, string>();

      for (const img of images) {
        if (img.src && !img.src.startsWith('data:')) {
          originalSrcs.set(img, img.src);
          const b64 = await convertUrlToBase64(img.src);
          if (b64.startsWith('data:')) {
            img.src = b64;
          }
        }
      }

      // 3. انتظار قصير للتأكد من استقرار الـ DOM
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 4. تصدير الصورة كـ PNG باستخدام Blob لضمان الجودة العالية والاستقرار
      const blob = await toBlob(node, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: currentSlide.theme.background,
        width: 1080,
        height: 1620,
        style: {
          transform: 'none',
          borderRadius: '0'
        }
      });
      
      if (!blob) throw new Error("فشل توليد بيانات الصورة.");

      // استعادة الروابط الأصلية
      originalSrcs.forEach((src, img) => {
        img.src = src;
      });

      const safeTitle = currentSlide.mainTitle.replace(/[^\u0600-\u06FF\s]/g, '').trim().slice(0, 20) || 'Design';
      download(blob, `SuraBuilder-${safeTitle}.png`, 'image/png');
      
    } catch (error: any) {
      console.error('Export error details:', error);
      
      let msg = "حدث خطأ غير متوقع أثناء الحفظ.";
      if (error instanceof Error) {
        msg = error.message;
      } else if (typeof error === 'string') {
        msg = error;
      } else if (error && typeof error === 'object') {
        // فك تشفير الكائن الغامض [object Object]
        try {
          msg = error.message || JSON.stringify(error);
        } catch (e) {
          msg = "خطأ في معالجة الموارد (CORS أو الذاكرة).";
        }
      }

      setDownloadError(msg);
      setTimeout(() => setDownloadError(null), 10000);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleAiGenerate = async () => {
    if (!aiTopic) return;
    setIsGenerating(true);
    const content = await generateSlideContent(aiTopic);
    if (content) {
      const newPoints: InfographicPoint[] = content.points.map((p: any, i: number) => ({
        id: `ap${i}`,
        text: p.text,
        icon: p.icon
      }));

      updateSlide({
        mainTitle: content.mainTitle,
        highlightText: content.highlightText,
        points: newPoints,
        speakerName: content.speakerName,
        speakerTitle: content.speakerTitle,
        eventTitle: content.eventTitle,
        eventDate: content.eventDate
      });
    }
    setIsGenerating(false);
  };

  const tabs = [
    { id: 'custom', label: 'CSS', icon: <Code size={18} /> },
    { id: 'themes', label: 'الألوان', icon: <Palette size={18} /> },
    { id: 'media', label: 'الوسائط', icon: <ImageIcon size={18} /> },
    { id: 'texts', label: 'المحتوى', icon: <TypeIcon size={18} /> },
    { id: 'ai', label: 'الذكاء', icon: <Sparkles size={18} /> },
  ] as const;

  return (
    <div className="app-container">

      {/* Sidebar - Control Panel */}
      <div className="sidebar">

        {/* Header Tabs */}
        <div className="tabs-container">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`tab-button ${
                activeTab === tab.id ? 'active' : ''
              }`}
            >
              {tab.icon}
              <span className="tab-label">{tab.label}</span>
              {activeTab === tab.id && <div className="absolute bottom-0 w-full h-1 bg-[#00E5FF]" />}
            </button>
          ))}
        </div>

        <div className="sidebar-content custom-scrollbar">

          {activeTab === 'ai' && (
            <div className="space-y-6">
              <div className="ai-card">
                <div className="ai-header">
                    <div className="ai-icon-wrapper"><Sparkles className="ai-icon" size={20} /></div>
                    <h3 className="ai-title">مساعد التصميم الذكي</h3>
                </div>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="عن ماذا تريد التحدث اليوم؟"
                  className="ai-input"
                />
                <button
                  onClick={handleAiGenerate}
                  disabled={isGenerating}
                  className="ai-button"
                >
                  {isGenerating ? <Loader2 className="ai-button-icon spin" size={20} /> : <Sparkles size={18} />}
                  توليد المحتوى بالكامل
                </button>
              </div>
            </div>
          )}

          {activeTab === 'texts' && (
            <div className="space-y-8 animate-in slide-in-from-left duration-300">
              <section>
                <div className="section-header">
                    <TypeIcon size={16} />
                    <h3 className="section-title">عناوين العرض</h3>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="input-label">العنوان الرئيسي</label>
                    <input
                      type="text"
                      className="text-input"
                      value={currentSlide.mainTitle}
                      onChange={(e) => updateSlide({ mainTitle: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="input-label">النص المميز</label>
                    <textarea
                      className="textarea-input"
                      value={currentSlide.highlightText}
                      onChange={(e) => updateSlide({ highlightText: e.target.value })}
                    />
                  </div>
                </div>
              </section>

              <section>
                <div className="section-header">
                    <Settings2 size={16} />
                    <h3 className="section-title">النقاط الست</h3>
                </div>
                <div className="space-y-4">
                  {currentSlide.points.map((point, index) => (
                    <div key={point.id} className="point-card">
                      <div className="point-header">
                          <span className="point-label">POINT 0{index + 1}</span>
                          <IconSelector
                              currentIcon={point.icon}
                              onSelect={(icon) => {
                                const newPoints = currentSlide.points.map(p => p.id === point.id ? { ...p, icon } : p);
                                updateSlide({ points: newPoints });
                              }}
                          />
                      </div>
                      <textarea
                        className="point-textarea"
                        value={point.text}
                        rows={2}
                        onChange={(e) => {
                            const newPoints = currentSlide.points.map(p => p.id === point.id ? { ...p, text: e.target.value } : p);
                            updateSlide({ points: newPoints });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-8 animate-in slide-in-from-left duration-300">
              <section className="upload-section">
                <div className="section-header">
                    <ImageIcon size={16} />
                    <h3 className="section-title">رفع الصور والشعارات</h3>
                </div>

                <div className="upload-grid">
                    <div className="upload-group">
                        <label className="upload-label">شعار مخصص (Logo)</label>
                        <div className="upload-wrapper">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, 'logoImage')}
                                className="upload-input"
                                id="logo-upload"
                            />
                            <label htmlFor="logo-upload" className="upload-button">
                                <div className="upload-icon-wrapper">
                                  <Upload size={20} />
                                </div>
                                <div className="upload-text">
                                    <span className="upload-title">رفع الشعار</span>
                                    <span className="upload-hint">سيظهر في الزاوية العلوية اليسرى</span>
                                </div>
                                {currentSlide.logoImage && (
                                  <div className="upload-preview">
                                      <img src={currentSlide.logoImage} className="upload-preview-image" alt="Current Logo" />
                                  </div>
                                )}
                            </label>
                        </div>
                    </div>

                    {/* Logo Selector - Pre-made Logos */}
                    <div className="upload-group">
                        <label className="upload-label">أو اختر من الشعارات الجاهزة</label>
                        <LogoSelector
                            selectedLogo={currentSlide.logoImage}
                            onSelect={(logoUrl) => updateSlide({ logoImage: logoUrl })}
                        />
                    </div>

                    <div className="upload-group">
                        <label className="upload-label">صورة الخلفية</label>
                        <div className="upload-wrapper">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, 'backgroundImage')}
                                className="upload-input"
                                id="bg-upload"
                            />
                            <label htmlFor="bg-upload" className="upload-area">
                                <Plus className="upload-area-icon" />
                                <p className="upload-area-text">اختر صورة الخلفية</p>
                            </label>
                        </div>
                    </div>

                    <div className="upload-group">
                        <label className="upload-label">صورة المتحدث</label>
                        <div className="upload-wrapper">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, 'speakerImage')}
                                className="upload-input"
                                id="speaker-upload"
                            />
                            <label htmlFor="speaker-upload" className="upload-area">
                                <Plus className="upload-area-icon" />
                                <p className="upload-area-text">اختر صورة الشخصية</p>
                            </label>
                        </div>
                    </div>
                </div>
              </section>

              <section className="space-y-4 pt-4 border-t border-slate-800">
                <div className="section-header">
                    <Settings2 size={16} />
                    <h3 className="section-title">المتحدث والفعالية</h3>
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="اسم المتحدث"
                    className="text-input"
                    value={currentSlide.speakerName}
                    onChange={(e) => updateSlide({ speakerName: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="المنصب"
                    className="text-input"
                    value={currentSlide.speakerTitle}
                    onChange={(e) => updateSlide({ speakerTitle: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="عنوان الفعالية"
                    className="text-input"
                    value={currentSlide.eventTitle}
                    onChange={(e) => updateSlide({ eventTitle: e.target.value })}
                  />
                </div>
              </section>
            </div>
          )}

          {activeTab === 'themes' && (
            <ThemesTab
              currentTheme={currentSlide.theme}
              onThemeChange={(newTheme) => updateSlide({ theme: newTheme })}
            />
          )}

          {activeTab === 'custom' && (
            <CustomizationTab
              css={currentSlide.customCss || ''}
              onChange={(newCss) => updateSlide({ customCss: newCss })}
            />
          )}

        </div>

        {/* Action Footer */}
        <div className="p-6 border-t border-slate-800 bg-[#111B27] flex flex-col gap-4">
          {downloadError && (
            <div className="error-alert">
              <AlertCircle size={18} className="error-icon" />
              <div className="error-content">
                <p className="error-title">تنبيه أثناء التصدير</p>
                <p className="error-message">{downloadError}</p>
                <p className="error-tip">
                   <Info size={10} className="error-tip-icon" /> نصيحة: إذا استمر الخطأ، جرب استخدام صور مرفوعة من جهازك.
                </p>
              </div>
            </div>
          )}
          <button
            disabled={isDownloading}
            className={`download-button ${isDownloading ? 'disabled' : 'enabled'}`}
            onClick={handleDownload}
          >
            {isDownloading ? <Loader2 className="download-button-icon spin" size={20} /> : <Download size={20} />}
            {isDownloading ? 'جاري التحضير النهائي...' : 'حفظ التصميم كصورة'}
          </button>
        </div>
      </div>

      {/* Main Stage - Preview Area */}
      <div className="main-stage">

        {/* Navigation Control Bar */}
        <div className="nav-bar">
          <div className="nav-controls">
              <button
                  onClick={() => setActiveSlideIndex(Math.max(0, activeSlideIndex - 1))}
                  disabled={activeSlideIndex === 0}
                  className="nav-button"
              >
                  <ChevronRight className="nav-button-icon" size={24} />
              </button>
              <div className="nav-indicators">
                  {slides.map((_, i) => (
                      <div
                          key={i}
                          className={`nav-indicator ${activeSlideIndex === i ? 'active' : ''}`}
                      />
                  ))}
              </div>
              <button
                  onClick={() => setActiveSlideIndex(Math.min(slides.length - 1, activeSlideIndex + 1))}
                  disabled={activeSlideIndex === slides.length - 1}
                  className="nav-button"
              >
                  <ChevronLeft className="nav-button-icon" size={24} />
              </button>

              <div className="nav-divider"></div>

              <button
                  onClick={() => {
                      const newSlide = { ...INITIAL_SLIDE, id: Date.now().toString(), theme: currentSlide.theme };
                      setSlides([...slides, newSlide]);
                      setActiveSlideIndex(slides.length);
                  }}
                  className="nav-add-button"
                  title="إضافة شريحة"
              >
                  <Plus className="nav-add-icon" size={26} />
              </button>

              {slides.length > 1 && (
                  <button
                      onClick={() => {
                          const newSlides = slides.filter((_, i) => i !== activeSlideIndex);
                          setSlides(newSlides);
                          setActiveSlideIndex(Math.max(0, activeSlideIndex - 1));
                      }}
                      className="nav-delete-button"
                  >
                      <Trash2 className="nav-delete-icon" size={24} />
                  </button>
              )}
          </div>
        </div>

        {/* Main Canvas Container */}
        <div className="canvas-container custom-scrollbar">
          <div className="canvas-wrapper">
              <div ref={slideRef} className="canvas-slide">
                  <SlideCanvas data={currentSlide} />
              </div>
          </div>
        </div>

        {/* Dimensions Indicator */}
        <div className="footer-info">
            <Settings2 className="footer-icon" size={12} />
            <span>INSTITUTIONAL VERTICAL 1080 × 1620 PX</span>
            <span className="footer-separator">|</span>
            <span className="footer-active">ACTIVE SLIDE: {activeSlideIndex + 1} / {slides.length}</span>
        </div>
      </div>
    </div>
  );
};

export default App;
