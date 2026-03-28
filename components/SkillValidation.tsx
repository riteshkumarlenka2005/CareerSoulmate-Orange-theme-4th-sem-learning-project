
import React, { useState, useRef } from 'react';
import { analyzeArt } from '../services/geminiService';

interface SkillValidationProps {
  type: 'art' | 'code' | 'logic' | 'voice' | 'speed';
  career: string;
  onClose: () => void;
}

const SkillValidation: React.FC<SkillValidationProps> = ({ type, career, onClose }) => {
  const [step, setStep] = useState<'intro' | 'active' | 'analyzing' | 'result'>('intro');
  const [result, setResult] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    draw(e);
  };
  const stopDrawing = () => setIsDrawing(false);
  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;

    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#f97316';

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleSubmitArt = async () => {
    if (!canvasRef.current) return;
    setStep('analyzing');
    const base64 = canvasRef.current.toDataURL('image/png').split(',')[1];
    const analysis = await analyzeArt(base64);
    setResult(analysis);
    setStep('result');
  };

  const renderContent = () => {
    switch (step) {
      case 'intro':
        return (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-black text-orange-500">Skill Validation: {type.toUpperCase()}</h2>
            <p className="opacity-70 text-slate-300">
              {type === 'art' && `To be a great ${career}, creativity is key. Draw a simple concept representing "Growth" on the canvas.`}
              {type === 'code' && `Problem-solving is the heart of ${career}. Let's test your logical thinking.`}
              {type === 'logic' && `Analyze a scenario and make the optimal decision.`}
            </p>
            <button
              onClick={() => setStep('active')}
              className="px-12 py-4 rounded-full font-bold shadow-xl bg-orange-600 text-white hover:bg-orange-700 transition-all"
            >
              Start Challenge
            </button>
          </div>
        );

      case 'active':
        if (type === 'art') {
          return (
            <div className="space-y-4">
              <h3 className="text-center font-bold text-orange-400">Concept: "Growth"</h3>
              <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseUp={stopDrawing}
                onMouseMove={draw}
                onTouchStart={startDrawing}
                onTouchEnd={stopDrawing}
                onTouchMove={draw}
                className="w-full h-[400px] border-2 rounded-2xl cursor-crosshair bg-black border-slate-700"
                width={800}
                height={400}
              />
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    const ctx = canvasRef.current?.getContext('2d');
                    ctx?.clearRect(0, 0, 800, 400);
                  }}
                  className="flex-1 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-400"
                >
                  Clear
                </button>
                <button
                  onClick={handleSubmitArt}
                  className="flex-1 py-3 rounded-xl font-bold bg-orange-600 text-white hover:bg-orange-700"
                >
                  Submit for AI Analysis
                </button>
              </div>
            </div>
          );
        }
        return <div className="text-center py-20 text-slate-500 italic">Advanced logical challenge syncing...</div>;

      case 'analyzing':
        return (
          <div className="text-center space-y-6 py-20">
            <div className="w-20 h-20 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-xl animate-pulse text-orange-400">Soulmate AI is analyzing your unique DNA...</p>
          </div>
        );

      case 'result':
        return (
          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-black border border-orange-500/30">
              <h3 className="text-2xl font-black mb-4 flex items-center gap-2 text-orange-500">
                <span>📊</span> AI Analysis Result
              </h3>
              <p className="whitespace-pre-wrap leading-relaxed opacity-90 text-slate-300">{result}</p>
            </div>
            <button
              onClick={onClose}
              className="w-full py-4 rounded-xl font-bold bg-orange-600 text-white shadow-xl hover:bg-orange-700"
            >
              Back to Career Info
            </button>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-3xl rounded-[40px] p-8 md:p-12 shadow-3xl animate-in fade-in zoom-in duration-500 bg-slate-900 text-white border border-orange-500/20">
        <button onClick={onClose} className="absolute top-8 right-8 p-2 rounded-full hover:bg-slate-800 text-2xl">✕</button>
        {renderContent()}
      </div>
    </div>
  );
};

export default SkillValidation;
