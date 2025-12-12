import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { SebasConfig, ConversationTakeover } from '@/types/sebas';
import { DEFAULT_SEBAS_CONFIG } from '@/types/sebas';

interface SebasContextType {
    config: SebasConfig;
    updateConfig: (config: Partial<SebasConfig>) => void;
    takeovers: Map<string, ConversationTakeover>;
    enableTakeover: (conversationId: string) => void;
    disableTakeover: (conversationId: string) => void;
    isTakeoverEnabled: (conversationId: string) => boolean;
}

const SebasContext = createContext<SebasContextType | undefined>(undefined);

export function SebasProvider({ children }: { children: ReactNode }) {
    const [config, setConfig] = useState<SebasConfig>(DEFAULT_SEBAS_CONFIG);
    const [takeovers, setTakeovers] = useState<Map<string, ConversationTakeover>>(new Map());

    const updateConfig = (partialConfig: Partial<SebasConfig>) => {
        setConfig(prev => ({
            ...prev,
            ...partialConfig
        }));
    };

    const enableTakeover = (conversationId: string) => {
        setTakeovers(prev => {
            const newMap = new Map(prev);
            newMap.set(conversationId, {
                conversationId,
                enabled: true,
                startedAt: new Date().toISOString(),
                responseCount: 0
            });
            return newMap;
        });
    };

    const disableTakeover = (conversationId: string) => {
        setTakeovers(prev => {
            const newMap = new Map(prev);
            newMap.delete(conversationId);
            return newMap;
        });
    };

    const isTakeoverEnabled = (conversationId: string) => {
        return takeovers.has(conversationId);
    };

    return (
        <SebasContext.Provider value={{
            config,
            updateConfig,
            takeovers,
            enableTakeover,
            disableTakeover,
            isTakeoverEnabled
        }}>
            {children}
        </SebasContext.Provider>
    );
}

export function useSebas() {
    const context = useContext(SebasContext);
    if (!context) {
        throw new Error('useSebas must be used within SebasProvider');
    }
    return context;
}
