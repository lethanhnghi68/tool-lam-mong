
import React, { useState, useCallback } from 'react';
import { NailOptions, NailParameters, Language, MetaOption, DesignState, Quality, ImageCount } from './types';
import { NAIL_OPTIONS, UI_TEXT, THEMES } from './constants';
import { generateNailDesignImage } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import { applyTheme } from './utils/themeUtils';
import ImageUploader from './components/ImageUploader';
import SelectInput from './components/SelectInput';
import RadioGroup from './components/RadioGroup';
import ResultDisplay from './components/ResultDisplay';
import Header from './components/Header';
import { PhotoIcon } from './components/icons';

const App: React.FC = () => {
  const [designState, setDesignState] = useState<DesignState>({
    faceImage: null,
    handImage: null,
    shape: 'Oval',
    length: 'Medium',
    baseColor: 'Solid',
    design: 'Minimalist',
    finish: 'Glossy',
    contextPrompt: '',
    metaOption: 'Manual',
    quality: '2K',
    imageCount: 1,
  });
  const [language, setLanguage] = useState<Language>('VN');
  const [themeId, setThemeId] = useState<string>('default');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<string[] | null>(null);

  const texts = UI_TEXT[language];
  const isManualMode = designState.metaOption === 'Manual';

  const handleStateChange = <K extends keyof DesignState>(key: K, value: DesignState[K]) => {
    setDesignState(prevState => ({ ...prevState, [key]: value }));
  };
  
  const handleThemeChange = useCallback((newThemeId: string) => {
      const newTheme = THEMES.find(t => t.id === newThemeId);
      if (newTheme) {
          setThemeId(newThemeId);
          applyTheme(newTheme);
      }
  }, []);

  const getTranslatedOptions = useCallback((category: 'shape' | 'length' | 'baseColor' | 'design' | 'finish') => {
    const options = NAIL_OPTIONS[category] as string[];
    return options.map(option => ({
        value: option,
        label: texts.options?.[category]?.[option] ?? option,
    }));
  }, [texts.options]);


  const handleImageUpload = (type: 'faceImage' | 'handImage') => async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      handleStateChange(type, { base64, mimeType: file.type });
    } catch (err) {
      setError(texts.errors.image_upload);
    }
  };

  const handleSubmit = useCallback(async () => {
    if (!designState.faceImage || !designState.handImage) {
      setError(texts.errors.missing_images);
      return;
    }

    setLoading(true);
    setError(null);
    setGeneratedImages(null);

    try {
      const results = await generateNailDesignImage(designState, language);
      setGeneratedImages(results);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : texts.errors.generation_failed);
    } finally {
      setLoading(false);
    }
  }, [designState, language, texts.errors]);
  
  const handleDownload = useCallback((imageData: string) => {
    if (imageData) {
      const link = document.createElement('a');
      link.href = `data:image/jpeg;base64,${imageData}`;
      link.download = `virtual-nail-design-${Date.now()}.jpeg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, []);

  return (
    <div className="min-h-screen font-sans flex flex-col bg-secondary text-accent transition-colors duration-500">
      <Header 
        currentLang={language} 
        onLangChange={setLanguage} 
        texts={texts} 
        currentThemeId={themeId}
        onThemeChange={handleThemeChange}
      />
      <main className="container mx-auto p-4 lg:p-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls Column */}
          <div className="bg-card-bg/70 backdrop-blur-sm border border-highlight/10 p-6 rounded-2xl shadow-lg flex flex-col gap-6 transition-colors duration-500">
            <h2 className="text-4xl text-center font-headline text-highlight border-b-2 border-highlight/20 pb-2">{texts.controls_title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ImageUploader label={texts.face_image_label} onFileSelect={handleImageUpload('faceImage')} texts={texts} />
              <ImageUploader label={texts.hand_image_label} onFileSelect={handleImageUpload('handImage')} texts={texts} />
            </div>

            <div>
              <label className="block text-sm font-medium text-accent/80 mb-2 text-center">{texts.meta_option.label}</label>
              <RadioGroup
                options={NAIL_OPTIONS.metaOption.map(opt => ({ value: opt, label: texts.meta_option[opt.split(' ')[0].toLowerCase() as keyof typeof texts.meta_option] }))}
                selectedValue={designState.metaOption}
                onChange={(val) => handleStateChange('metaOption', val as MetaOption)}
              />
            </div>
            
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity duration-300 ${isManualMode ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
              <SelectInput label={texts.shape.label} value={designState.shape} options={getTranslatedOptions('shape')} onChange={(e) => handleStateChange('shape', e.target.value as NailParameters['shape'])} disabled={!isManualMode} />
              <SelectInput label={texts.length.label} value={designState.length} options={getTranslatedOptions('length')} onChange={(e) => handleStateChange('length', e.target.value as NailParameters['length'])} disabled={!isManualMode} />
              <SelectInput label={texts.baseColor.label} value={designState.baseColor} options={getTranslatedOptions('baseColor')} onChange={(e) => handleStateChange('baseColor', e.target.value as NailParameters['baseColor'])} disabled={!isManualMode} />
              <SelectInput label={texts.design.label} value={designState.design} options={getTranslatedOptions('design')} onChange={(e) => handleStateChange('design', e.target.value as NailParameters['design'])} disabled={!isManualMode} />
              <SelectInput label={texts.finish.label} value={designState.finish} options={getTranslatedOptions('finish')} onChange={(e) => handleStateChange('finish', e.target.value as NailParameters['finish'])} disabled={!isManualMode} />
            </div>

             <div>
              <label htmlFor="context-prompt" className="block text-sm font-medium text-accent/80 text-center">{texts.context_prompt_label}</label>
              <textarea
                id="context-prompt"
                rows={3}
                className="mt-1 block w-full bg-secondary/50 border-accent/20 rounded-md shadow-sm focus:ring-highlight focus:border-highlight sm:text-sm text-accent placeholder-gray-500"
                placeholder={texts.context_prompt_placeholder}
                value={designState.contextPrompt}
                onChange={(e) => handleStateChange('contextPrompt', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectInput
                label={texts.image_count_label}
                value={designState.imageCount}
                options={NAIL_OPTIONS.imageCount.map(o => ({ value: o, label: String(o) }))}
                onChange={(e) => handleStateChange('imageCount', parseInt(e.target.value, 10) as ImageCount)}
              />
               <SelectInput
                label={texts.quality_label}
                value={designState.quality}
                options={NAIL_OPTIONS.quality.map(o => ({ value: o, label: o }))}
                onChange={(e) => handleStateChange('quality', e.target.value as Quality)}
              />
            </div>

            {/* Theme Selection Component */}
            <div>
              <label className="block text-sm font-medium text-accent/80 mb-2 text-center">{texts.theme_selection_label}</label>
              <div className="flex flex-wrap justify-center gap-4 bg-secondary/30 p-4 rounded-xl border border-accent/10">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => handleThemeChange(theme.id)}
                    className={`w-10 h-10 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 flex items-center justify-center relative ${
                      themeId === theme.id 
                        ? 'ring-2 ring-accent ring-offset-2 ring-offset-card-bg scale-110' 
                        : 'hover:ring-2 hover:ring-accent/50'
                    }`}
                    style={{ backgroundColor: theme.colors['--color-primary'] }}
                    title={texts.theme_names?.[theme.id] || theme.name}
                    aria-label={`Select theme ${theme.name}`}
                  >
                     {themeId === theme.id && (
                        <span className="absolute inset-0 flex items-center justify-center text-secondary font-bold">
                          ✓
                        </span>
                     )}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading || !designState.faceImage || !designState.handImage}
              className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-highlight to-primary text-secondary font-bold py-3 px-4 rounded-lg transform transition-all duration-300 hover:scale-105 hover:brightness-110 disabled:bg-none disabled:bg-gray-500 disabled:cursor-not-allowed disabled:scale-100"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {texts.generating_button}
                </>
              ) : (
                <>
                  <PhotoIcon /> {texts.generate_button}
                </>
              )}
            </button>
          </div>

          {/* Result Column */}
          <div className="bg-card-bg/70 backdrop-blur-sm border border-primary/10 p-6 rounded-2xl shadow-lg transition-colors duration-500">
            <h2 className="text-4xl text-center font-headline text-primary border-b-2 border-primary/20 pb-2 mb-6">{texts.result_title}</h2>
            {error && <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg mb-4">{error}</div>}
            <ResultDisplay 
              loading={loading}
              generatedImages={generatedImages}
              texts={texts}
              onDownload={handleDownload}
            />
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-red-500 text-base bg-secondary/50 transition-colors duration-500">
        {texts.footer.split('\n').map((line: string, index: number) => (
          <p key={index}>{line}</p>
        ))}
      </footer>
    </div>
  );
};

export default App;
