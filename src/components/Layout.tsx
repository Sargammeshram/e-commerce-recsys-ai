import type { ReactNode } from 'react';
import { LayoutDashboard, Sparkles, MessageSquare, ShoppingCart, User, Activity, AlertCircle } from 'lucide-react';
import { PROMPTS } from '../lib/prompts';

interface LayoutProps {
    children: ReactNode;
    activePromptId: string;
    onSelectPrompt: (id: string) => void;
}

const ICONS: Record<string, ReactNode> = {
    'product-summary': <ShoppingCart size={20} />,
    'user-behavior': <User size={20} />,
    'recommendation-reasoning': <Sparkles size={20} />,
    'why-this-product': <MessageSquare size={20} />,
    'top-n-summary': <LayoutDashboard size={20} />,
    'cold-start': <Activity size={20} />,
    'admin-explanation': <LayoutDashboard size={20} />,
    'fallback-explanation': <AlertCircle size={20} />,
};

export function Layout({ children, activePromptId, onSelectPrompt }: LayoutProps) {
    return (
        <div className="flex h-screen bg-[var(--bg-primary)] overflow-hidden">
            {/* Sidebar */}
            <aside className="w-72 bg-[var(--bg-secondary)] border-r border-[var(--border-color)] flex flex-col">
                <div className="p-6 border-b border-[var(--border-color)]">
                    <div className="flex items-center gap-2 text-[var(--accent-primary)]">
                        <Sparkles className="w-6 h-6" />
                        <h1 className="font-bold text-xl tracking-tight text-white">RecSys AI</h1>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-2">Prompt Engineering Playground</p>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                    {PROMPTS.map((prompt) => (
                        <button
                            key={prompt.id}
                            onClick={() => onSelectPrompt(prompt.id)}
                            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-all duration-200 ${activePromptId === prompt.id
                                ? 'bg-[var(--accent-primary)] text-white shadow-lg shadow-blue-500/20'
                                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-white'
                                }`}
                        >
                            <span className={activePromptId === prompt.id ? 'text-white' : 'text-[var(--text-secondary)]'}>
                                {ICONS[prompt.id] || <Sparkles size={20} />}
                            </span>
                            <span className="text-sm font-medium truncate">{prompt.title}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-[var(--border-color)]">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                            AI
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white">Antigravity Agent</p>
                            <p className="text-xs text-[var(--text-secondary)]">Online</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden relative">
                {children}
            </main>
        </div>
    );
}
