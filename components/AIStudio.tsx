import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { generateCustomImage, generateVeoVideo } from '../services/geminiService';
import { Wand2, Video, Image as ImageIcon, Loader2, ArrowLeft, Upload, Download } from 'lucide-react';

interface AIStudioProps {
  onBack: () => void;
}

const AIStudio: React.FC<AIStudioProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'IMAGE' | 'VIDEO'>('IMAGE');
  
  // Image State
  const [imgPrompt, setImgPrompt] = useState('');
  const [imgSize, setImgSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [isImgLoading, setIsImgLoading] = useState(false);

  // Video State
  const [vidPrompt, setVidPrompt] = useState('');
  const [vidAspectRatio, setVidAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [isVidLoading, setIsVidLoading] = useState(false);
  const [vidStatus, setVidStatus] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateImage = async () => {
    if (!imgPrompt) return;
    setIsImgLoading(true);
    setGeneratedImg(null);
    try {
      const result = await generateCustomImage(imgPrompt, imgSize);
      setGeneratedImg(result);
    } catch (e) {
      alert("Failed to generate image. Try again.");
    } finally {
      setIsImgLoading(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!selectedImage || !vidPrompt) return;
    setIsVidLoading(true);
    setGeneratedVideo(null);
    setVidStatus('Initializing Veo...');
    
    try {
      const result = await generateVeoVideo(vidPrompt, selectedImage, vidAspectRatio);
      setGeneratedVideo(result);
    } catch (e) {
      alert("Failed to generate video. Make sure you selected a paid API key.");
    } finally {
      setIsVidLoading(false);
      setVidStatus('');
    }
  };

  return (
    <div className="min-h-screen bg-black/90 text-white p-4 md:p-8 overflow-y-auto z-50 fixed inset-0">
      <div className="max-w-4xl mx-auto">
        <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
            <ArrowLeft size={20} /> Back to Surprise
        </button>

        <h1 className="text-3xl font-hand mb-2 flex items-center gap-3">
            <Wand2 className="text-purple-400" />
            Creator Studio
        </h1>
        <p className="text-gray-400 mb-8">Generate custom assets to replace the broken ones!</p>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-700 pb-1">
            <button 
                onClick={() => setActiveTab('IMAGE')}
                className={`pb-3 px-4 font-bold flex items-center gap-2 transition-all ${activeTab === 'IMAGE' ? 'text-purple-400 border-b-2 border-purple-400' : 'text-gray-500 hover:text-gray-300'}`}
            >
                <ImageIcon size={18} /> Nano Banana Pro (Images)
            </button>
            <button 
                onClick={() => setActiveTab('VIDEO')}
                className={`pb-3 px-4 font-bold flex items-center gap-2 transition-all ${activeTab === 'VIDEO' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500 hover:text-gray-300'}`}
            >
                <Video size={18} /> Veo (Video Animation)
            </button>
        </div>

        {/* IMAGE GEN CONTENT */}
        {activeTab === 'IMAGE' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-400 mb-2">Prompt</label>
                        <textarea 
                            value={imgPrompt}
                            onChange={(e) => setImgPrompt(e.target.value)}
                            placeholder="A cute bear holding a heart in Peru style..."
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-purple-500 focus:outline-none h-32 resize-none"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-bold text-gray-400 mb-2">Image Size</label>
                        <div className="flex gap-2">
                            {(['1K', '2K', '4K'] as const).map(size => (
                                <button
                                    key={size}
                                    onClick={() => setImgSize(size)}
                                    className={`px-4 py-2 rounded-lg font-bold border transition-all ${imgSize === size ? 'bg-purple-500/20 border-purple-500 text-purple-300' : 'bg-gray-800 border-gray-700 text-gray-400'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleGenerateImage}
                        disabled={isImgLoading || !imgPrompt}
                        className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-colors"
                    >
                        {isImgLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
                        {isImgLoading ? "Generating..." : "Generate Image"}
                    </button>
                </div>

                <div className="bg-gray-900 rounded-2xl border-2 border-dashed border-gray-700 flex items-center justify-center min-h-[300px] overflow-hidden relative">
                    {generatedImg ? (
                        <div className="relative group w-full h-full">
                            <img src={generatedImg} alt="Generated" className="w-full h-full object-contain" />
                            <a 
                                href={generatedImg} 
                                download="generated-love.png"
                                className="absolute top-2 right-2 bg-black/60 p-2 rounded-full hover:bg-black text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Download size={20} />
                            </a>
                        </div>
                    ) : (
                        <div className="text-center text-gray-600">
                            <ImageIcon size={48} className="mx-auto mb-2 opacity-50" />
                            <p>Your masterpiece will appear here</p>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* VIDEO GEN CONTENT */}
        {activeTab === 'VIDEO' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-400 mb-2">1. Upload Photo</label>
                        <div className="relative">
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 flex items-center gap-3 hover:bg-gray-750 transition-colors">
                                <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">
                                    <Upload size={20} />
                                </div>
                                <span className="text-sm text-gray-300 truncate">
                                    {selectedImage ? "Image Selected" : "Click to upload an image"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {selectedImage && (
                        <div className="w-24 h-24 rounded-lg overflow-hidden border border-gray-600">
                            <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-bold text-gray-400 mb-2">2. Prompt (What should happen?)</label>
                        <textarea 
                            value={vidPrompt}
                            onChange={(e) => setVidPrompt(e.target.value)}
                            placeholder="The bear waves its hand and smiles..."
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none h-24 resize-none"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-bold text-gray-400 mb-2">3. Aspect Ratio</label>
                        <div className="flex gap-2">
                            {(['16:9', '9:16'] as const).map(ratio => (
                                <button
                                    key={ratio}
                                    onClick={() => setVidAspectRatio(ratio)}
                                    className={`px-4 py-2 rounded-lg font-bold border transition-all ${vidAspectRatio === ratio ? 'bg-blue-500/20 border-blue-500 text-blue-300' : 'bg-gray-800 border-gray-700 text-gray-400'}`}
                                >
                                    {ratio}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleGenerateVideo}
                        disabled={isVidLoading || !vidPrompt || !selectedImage}
                        className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-colors"
                    >
                        {isVidLoading ? <Loader2 className="animate-spin" /> : <Video />}
                        {isVidLoading ? "Generating with Veo..." : "Animate with Veo"}
                    </button>
                    
                    {isVidLoading && (
                        <p className="text-xs text-center text-blue-300 animate-pulse">
                            {vidStatus} This may take a few minutes.
                        </p>
                    )}
                     <p className="text-xs text-center text-gray-500">
                        * Requires a paid API key via Google AI Studio
                    </p>
                </div>

                <div className="bg-gray-900 rounded-2xl border-2 border-dashed border-gray-700 flex items-center justify-center min-h-[300px] overflow-hidden relative">
                    {generatedVideo ? (
                        <div className="w-full h-full">
                            <video controls src={generatedVideo} className="w-full h-full object-contain" autoPlay loop />
                        </div>
                    ) : (
                        <div className="text-center text-gray-600">
                            <Video size={48} className="mx-auto mb-2 opacity-50" />
                            <p>Veo animation will appear here</p>
                        </div>
                    )}
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default AIStudio;