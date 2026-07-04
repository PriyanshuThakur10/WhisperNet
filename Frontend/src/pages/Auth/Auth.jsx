import { LucideMessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Auth = ({ children }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 px-4 py-12 relative overflow-hidden selection:bg-slack-medium selection:text-white">
            {/* Ambient Background Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-slack/15 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/15 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="w-full max-w-[420px] z-10 space-y-6">
                {/* Brand Header */}
                <div 
                    className="flex flex-col items-center text-center space-y-3 mb-2 cursor-pointer group"
                    onClick={() => navigate('/')}
                >
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slack to-indigo-600 flex items-center justify-center shadow-lg shadow-slack/20 transition-transform duration-200 group-hover:scale-105">
                        <LucideMessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-white">WhisperNet</h2>
                        <p className="text-xs text-slate-400 mt-1">Real-time team communication hub</p>
                    </div>
                </div>
                {children}
            </div>
        </div>
    );
};