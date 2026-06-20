import React, { useState, useEffect } from 'react';
import { History, Sparkles, AlertCircle } from 'lucide-react';
import DropZone from './components/DropZone';
import ConfigPanel from './components/ConfigPanel';
import ResultsDisplay from './components/ResultsDisplay';
import HistorySidebar from './components/HistorySidebar';
import { GEMINI_API_KEY } from './config';

// Generates dynamic mock responses when the user has no API key to test the app offline
const generateMockResponse = (platform, tone, length, includeEmojis, includeHashtags, customPrompt) => {
  const platformName = platform.charAt(0).toUpperCase() + platform.slice(1);
  const toneName = tone.charAt(0).toUpperCase() + tone.slice(1);
  
  let mainText = "";
  let shortText = "";
  let storyText = "";
  
  const emojiStr = includeEmojis ? "✨ 📸" : "";
  const hashtagStr = includeHashtags ? `\n\n#${platformName} #${toneName} #VisualContent #CapFlowDemo` : "";

  if (tone === 'creative') {
    mainText = `Exploring new perspectives and hidden angles. ${emojiStr} Sometimes, the best views are the ones we capture when we're just wandering and enjoying the moment. How does this make you feel? Let me know in the comments below!${hashtagStr}`;
    shortText = `Lost in the right direction. 🗺️✨`;
    storyText = `I took a step back and looked at the frame. It wasn't about getting the perfect shot; it was about freezing a feeling. That split second where the light hit just right, and everything else faded away. That's why I love capturing details—they tell the stories we forget to say out loud. What's one memory you wish you could frame forever? 👇`;
  } else if (tone === 'professional') {
    mainText = `Innovation is often found in the subtle details. ${emojiStr} Reviewing visual structures and design methodologies allows us to approach challenges from fresh angles. A strong aesthetic is more than just visual—it is a functional standard in digital representation.${hashtagStr}`;
    shortText = `Efficiency meets aesthetic standards. 📈`;
    storyText = `In today's digital economy, visual assets speak volumes before a single word is read. High-quality imagery doesn't just represent your brand; it establishes credibility and command. By leveraging clean structure and consistent framing, organizations can foster trust with global audiences. What is your primary design priority for this quarter?`;
  } else if (tone === 'funny') {
    mainText = `My therapist told me to focus on the big picture. Pretty sure this is what they meant. ${emojiStr} 10/10 would frame this and pretend I am a professional photographer. Don't check the other 47 blurry drafts on my phone.${hashtagStr}`;
    shortText = `It's called art, look it up. 💁‍♂️`;
    storyText = `Let's be completely honest: I spent approximately 15 minutes trying to find the perfect lighting for this, only for a random stranger to walk directly into the background. After some cropping wizardry and aggressive filter adjustments, here we are. A masterpiece. If anyone asks, I woke up like this and snapped it in 0.5 seconds.`;
  } else if (tone === 'casual') {
    mainText = `Just a little snapshot from today. ${emojiStr} Really liked the lighting and the general mood here. Hope everyone is having a relaxing and productive week!${hashtagStr}`;
    shortText = `Today's view. ☕`;
    storyText = `Nothing fancy, just wanted to share this little moment from today. Sometimes it's nice to just stop, appreciate what's right in front of you, and take a quick photo. What are your plans for the weekend? Let me know!`;
  } else if (tone === 'aesthetic') {
    mainText = `soft light and quiet corners. ${emojiStr} finding stillness in the middle of a noisy day. holding onto simple textures and gradients.${hashtagStr}`;
    shortText = `stillness in frames. 🍂`;
    storyText = `the sun came through the window at exactly 4:15. for a second, everything was cast in gold. it felt like a reminder that we don't always need to rush. there is poetry in the ordinary, if only we take the time to notice it.`;
  } else { // marketing
    mainText = `READY TO LEVEL UP? 🚀 ${emojiStr} Check out this stunning layout! We are officially opening slots for our next cohort of creators. Spots are limited—click the link in our bio to grab yours today before they fill up!${hashtagStr}`;
    shortText = `Don't miss out - link in bio! 📲`;
    storyText = `Here's the truth: standard marketing doesn't work anymore. You need visuals that stop the scroll and copy that converts. That's exactly what we help you build. If you're ready to scale your online presence, build a loyal brand audience, and automate your output—send us a DM with 'SCALE' and let's get started.`;
  }

  // Adjust length
  if (length === 'short') {
    mainText = mainText.split('.')[0] + (includeEmojis ? " ✨" : "") + hashtagStr;
  } else if (length === 'long') {
    mainText = mainText + "\n\n" + storyText;
  }

  if (customPrompt) {
    mainText = `[Demo Mode context: "${customPrompt}"]\n\n` + mainText;
  }

  return {
    main: mainText,
    short: shortText,
    story: storyText,
    isMock: true
  };
};

export default function App() {
  // Config & API Key
  const apiKey = GEMINI_API_KEY;
  
  // Image & Setup State
  const [selectedImage, setSelectedImage] = useState(null);
  const [platform, setPlatform] = useState('instagram');
  const [tone, setTone] = useState('creative');
  const [length, setLength] = useState('medium');
  const [includeEmojis, setIncludeEmojis] = useState(true);
  const [includeHashtags, setIncludeHashtags] = useState(true);
  const [customPrompt, setCustomPrompt] = useState('');

  // Results & History State
  const [results, setResults] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('capflow_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to parse history from localStorage', e);
      }
    }
  }, []);

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('capflow_history');
  };

  const handleRestoreItem = (item) => {
    setSelectedImage(item.image);
    setPlatform(item.platform);
    setTone(item.tone);
    setLength(item.length || 'medium');
    setIncludeEmojis(item.includeEmojis !== false);
    setIncludeHashtags(item.includeHashtags !== false);
    setCustomPrompt(item.customPrompt || '');
    setResults(item.results);
    setErrorMsg('');
  };

  const handleReset = () => {
    setSelectedImage(null);
    setPlatform('instagram');
    setTone('creative');
    setLength('medium');
    setIncludeEmojis(true);
    setIncludeHashtags(true);
    setCustomPrompt('');
    setResults(null);
    setErrorMsg('');
  };

  const generateCaptions = async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    setErrorMsg('');
    setResults(null);

    // Demo Mode Fallback: generates pre-built responses offline if no API Key is added
    if (!apiKey) {
      setTimeout(() => {
        try {
          const parsedResults = generateMockResponse(platform, tone, length, includeEmojis, includeHashtags, customPrompt);
          setResults(parsedResults);

          const newHistoryItem = {
            id: Date.now().toString(),
            image: selectedImage,
            platform,
            tone,
            length,
            includeEmojis,
            includeHashtags,
            customPrompt,
            results: parsedResults,
            timestamp: new Date().toISOString(),
          };

          const updatedHistory = [newHistoryItem, ...history].slice(0, 20);
          setHistory(updatedHistory);
          localStorage.setItem('capflow_history', JSON.stringify(updatedHistory));
        } catch (err) {
          setErrorMsg('An error occurred during mock generation.');
        } finally {
          setIsLoading(false);
        }
      }, 1500); // Wait 1.5s to show skeleton loading animations
      return;
    }

    try {
      // 1. Parse base64 parts
      const matches = selectedImage.match(/^data:([^;]+);base64,(.+)$/);
      if (!matches) {
        throw new Error('Invalid image format. Please try uploading another image.');
      }
      const mimeType = matches[1];
      const base64Data = matches[2];

      // 2. Build prompt
      const prompt = `You are a social media manager and copywriting expert. Analyze this image and generate three different types of social media captions/posts based on the user's settings.

User Settings:
- Target Platform: ${platform}
- Writing Tone: ${tone}
- Caption Length: ${length} (Short = brief one-liners; Medium = standard paragraphs; Long = multi-part thread/long story format)
- Include Emojis: ${includeEmojis ? 'Yes' : 'No'}
- Include Hashtags: ${includeHashtags ? 'Yes' : 'No'}
${customPrompt ? `- Additional Instructions: ${customPrompt}` : ''}

Format instructions:
1. "main": Generate a caption optimized specifically for the target platform: ${platform}. Use formatting appropriate for the platform (e.g. line breaks, professional tone for LinkedIn, emojis and aesthetic tone for Instagram, bold tags/hashtags where appropriate).
2. "short": A brief, high-impact one-liner caption or hook. Perfect for quick visual scrolling.
3. "story": A longer story/narrative post that starts with a powerful hook line to stop the scroll, followed by a story, and ending with a Call-To-Action (CTA).
`;

      // 3. Make fetch call using JSON response schema
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: prompt },
                  {
                    inlineData: {
                      mimeType: mimeType,
                      data: base64Data,
                    },
                  },
                ],
              },
            ],
            generationConfig: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: 'OBJECT',
                properties: {
                  main: { type: 'STRING', description: 'The main social media post optimized for the platform' },
                  short: { type: 'STRING', description: 'Short and punchy caption (one-liner)' },
                  story: { type: 'STRING', description: 'Story-driven, hook-first longer narrative caption or thread' }
                },
                required: ['main', 'short', 'story'],
              },
            },
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const statusMsg = errorData.error?.message || `HTTP ${response.status}`;
        if (response.status === 400 && statusMsg.includes('API key')) {
          throw new Error('Invalid API Key. Please contact the developer to verify the configured Gemini API key.');
        }
        throw new Error(`Failed to contact Gemini API: ${statusMsg}`);
      }

      const resJson = await response.json();
      const rawText = resJson.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error('Gemini API returned an empty or invalid content structure.');
      }

      const parsedResults = JSON.parse(rawText);
      setResults(parsedResults);

      // 4. Save to history local state + localStorage
      const newHistoryItem = {
        id: Date.now().toString(),
        image: selectedImage,
        platform,
        tone,
        length,
        includeEmojis,
        includeHashtags,
        customPrompt,
        results: parsedResults,
        timestamp: new Date().toISOString(),
      };

      const updatedHistory = [newHistoryItem, ...history].slice(0, 20); // cap at 20 items
      setHistory(updatedHistory);
      localStorage.setItem('capflow_history', JSON.stringify(updatedHistory));

    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'An unexpected error occurred during content generation.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <a href="/" className="logo-container" onClick={(e) => e.preventDefault()}>
          <div className="logo-icon">
            <Sparkles size={18} />
          </div>
          <span className="logo-text">
            CapFlow
          </span>
        </a>

        <div className="header-actions">
          <button 
            className="btn-icon" 
            onClick={() => setIsHistoryOpen(true)}
            title="Open History"
            aria-label="Open History"
          >
            <History size={18} />
          </button>
        </div>
      </header>

      {/* Demo Mode Alert Banner */}
      {!apiKey && (
        <div 
          style={{
            background: 'rgba(224, 122, 95, 0.08)',
            border: '1px solid rgba(224, 122, 95, 0.2)',
            borderRadius: '0.75rem',
            padding: '0.75rem 1.25rem',
            marginBottom: '1.5rem',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            boxShadow: '0 4px 12px rgba(224, 122, 95, 0.05)'
          }}
        >
          <Sparkles size={16} style={{ color: 'var(--accent-purple)' }} />
          <span>
            <strong>Demo Mode Active:</strong> No API key configured. Using pre-configured captions. Please contact the developer to configure the Gemini API Key.
          </span>
        </div>
      )}

      {/* Main Workspace Grid */}
      <main className="dashboard-grid">
        {/* Left Column: Image Upload and Configuration Controls */}
        <section className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Configure Post Settings
          </h2>

          {errorMsg && (
            <div 
              style={{
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '0.75rem',
                padding: '0.75rem 1rem',
                marginBottom: '1rem',
                color: 'rgb(248, 113, 113)',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'start',
                gap: '0.5rem',
                lineHeight: '1.4'
              }}
            >
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
              <div>{errorMsg}</div>
            </div>
          )}

          <DropZone 
            onImageSelected={setSelectedImage} 
            selectedImage={selectedImage} 
          />

          <ConfigPanel
            platform={platform}
            setPlatform={setPlatform}
            tone={tone}
            setTone={setTone}
            length={length}
            setLength={setLength}
            includeEmojis={includeEmojis}
            setIncludeEmojis={setIncludeEmojis}
            includeHashtags={includeHashtags}
            setIncludeHashtags={setIncludeHashtags}
            customPrompt={customPrompt}
            setCustomPrompt={setCustomPrompt}
            onSubmit={generateCaptions}
            onReset={handleReset}
            isLoading={isLoading}
            hasImage={!!selectedImage}
          />
        </section>

        {/* Right Column: AI Outputs Display */}
        <section style={{ minHeight: '400px' }}>
          <ResultsDisplay 
            results={results} 
            isLoading={isLoading} 
          />
        </section>
      </main>

      {/* Modals and Sidebars */}

      <HistorySidebar 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        history={history}
        onRestore={handleRestoreItem}
        onClearHistory={handleClearHistory}
      />

      {/* Footer */}
      <footer className="app-footer">
        <p>
          CapFlow • Crafted as a premium social media helper. All processing happens safely in your browser.
        </p>
      </footer>
    </div>
  );
}
