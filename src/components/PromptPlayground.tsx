import { useState } from 'react';
import { interpolatePrompt } from '../lib/prompts';
import type { PromptDefinition } from '../lib/prompts';
import { RefreshCw, Send, User, Bot, Wand } from 'lucide-react';
import { TypingEffect } from './TypingEffect';

interface PromptPlaygroundProps {
    prompt: PromptDefinition;
}

export function PromptPlayground({ prompt }: PromptPlaygroundProps) {
    const [values, setValues] = useState<Record<string, string>>({});
    const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai', text: string }>>([]);
    const [loading, setLoading] = useState(false);

    const handleInputChange = (key: string, value: string) => {
        setValues((prev) => ({ ...prev, [key]: value }));
    };

    const handleGenerate = () => {
        const interpolated = interpolatePrompt(prompt.template, values);
        setMessages([{ role: 'user', text: interpolated }]);
        setLoading(true);

        // Simulate API delay
        setTimeout(() => {
            setLoading(false);
            setMessages(prev => [...prev, { role: 'ai', text: generateMockResponse(prompt.id, values) }]);
        }, 1200);
    };

    const handleClear = () => {
        setMessages([]);
        setValues({});
    };

    const handleFillSample = () => {
        if (prompt.sampleData) {
            setValues(prompt.sampleData);
        }
    };

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <header className="px-8 py-6 border-b border-[var(--border-color)] bg-[var(--bg-primary)] flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{prompt.title}</h2>
                    <p className="text-[var(--text-secondary)] max-w-2xl">{prompt.description}</p>
                </div>
                <div className="flex gap-2">
                    {prompt.sampleData && (
                        <button
                            onClick={handleFillSample}
                            className="flex items-center gap-1 text-sm text-[var(--accent-primary)] hover:text-white transition-colors bg-[var(--bg-secondary)] px-3 py-1.5 rounded-lg border border-[var(--border-color)] hover:border-[var(--accent-primary)]"
                        >
                            <Wand size={14} />
                            Auto-Fill
                        </button>
                    )}
                    <button
                        onClick={handleClear}
                        className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors px-3 py-1.5"
                    >
                        Reset
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden">
                <div className="h-full grid grid-cols-1 lg:grid-cols-2">

                    {/* Left Panel: Inputs */}
                    <div className="overflow-y-auto p-8 border-r border-[var(--border-color)] bg-[var(--bg-primary)]">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-6 flex items-center gap-2">
                            Configuration
                        </h3>

                        <div className="space-y-6">
                            {Object.entries(prompt.inputs).map(([key, label]) => (
                                <div key={key} className="space-y-2">
                                    <label className="block text-sm font-medium text-[var(--text-primary)]">
                                        {label}
                                    </label>
                                    <textarea
                                        rows={3}
                                        className="input-field resize-none bg-[var(--bg-secondary)]"
                                        placeholder={`Enter ${label.toLowerCase()}...`}
                                        value={values[key] || ''}
                                        onChange={(e) => handleInputChange(key, e.target.value)}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
                            <button
                                onClick={handleGenerate}
                                disabled={loading}
                                className="w-full btn btn-primary py-3 text-lg"
                            >
                                {loading ? <RefreshCw className="animate-spin" /> : <Send size={20} />}
                                {loading ? 'Thinking...' : 'Start Conversation'}
                            </button>
                        </div>
                    </div>

                    {/* Right Panel: Conversation */}
                    <div className="overflow-y-auto p-8 bg-[var(--bg-secondary)] relative">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>

                        {messages.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-[var(--text-secondary)] opacity-50">
                                <Bot size={48} className="mb-4 text-[var(--accent-primary)]" />
                                <p className="text-lg">Ready to assist.</p>
                                <p className="text-sm">Configure the prompt to start.</p>
                            </div>
                        ) : (
                            <div className="space-y-8 max-w-3xl mx-auto">
                                {messages.map((msg, idx) => (
                                    <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fade-in`}>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-[var(--accent-primary)]' : 'bg-purple-600'}`}>
                                            {msg.role === 'user' ? <User size={20} className="text-white" /> : <Bot size={20} className="text-white" />}
                                        </div>

                                        <div className={`flex-1 max-w-[85%] rounded-2xl p-6 ${msg.role === 'user'
                                            ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-tr-none'
                                            : 'bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 text-white rounded-tl-none shadow-xl'
                                            }`}>
                                            {msg.role === 'user' ? (
                                                <div className="font-mono text-sm whitespace-pre-wrap opacity-90">{msg.text}</div>
                                            ) : (
                                                <div className="prose prose-invert max-w-none text-base leading-relaxed">
                                                    <TypingEffect text={msg.text} speed={15} />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                {loading && (
                                    <div className="flex gap-4 animate-fade-in">
                                        <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
                                            <Bot size={20} className="text-white" />
                                        </div>
                                        <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-2xl rounded-tl-none p-4 flex items-center gap-1">
                                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Mock Response Generator based on Prompt ID
function generateMockResponse(promptId: string, values: Record<string, string> = {}): string {
    switch (promptId) {
        case 'product-summary':
            // If we have the specific sample inputs, use the custom dynamic response requested
            if (values.category && values.features) {
                const price = values.priceRange || values.price || "$100-$150"; // Fallback logic
                return `This product is recommended because the user has shown interest in ${values.category} products and prefers items in the ${price} range. Its key features such as ${values.features} closely align with their browsing behavior.`;
            }
            return "The 'UltraBoost X' are high-performance running shoes designed for marathon runners, featuring adaptive cushioning and a breathable mesh upper. They offer exceptional energy return and comfort, making them ideal for long-distance training on various terrains.";
        case 'user-behavior':
            return `Based on the user's activity, here is the inferred intent:
• **Category Interest**: High interest in Electronics, specifically Gaming Peripherals (Mouse, Keyboards).
• **Price Sensitivity**: Moderate. Shows preference for mid-range value products ($50-$150) rather than premium flagship models.
• **Usage Intent**: Likely upgrading their current gaming setup or building a new workstation.`;
        case 'recommendation-reasoning':
            return "This Sony Noise-Canceling Headset is recommended because the user has extensively browsed high-end audio equipment and recently purchased a premium music player. Additionally, similar users who bought the music player frequently bundled it with this specific headset model.";
        case 'why-this-product':
            return "You're seeing this coffee maker because you've been checking out coffee beans and mugs recently. It's a top-rated choice for brewing the types of roasts you seem to like!";
        case 'cold-start':
            return "We're showing you these Trending Tech Gadgets because they are currently our best-sellers with 4.8+ star ratings. They are widely loved by our community and are a great starting point to explore what's new.";
        default:
            return "This is a simulated response for the prompt. In a real application, this would stream the output from an LLM.";
    }
}
