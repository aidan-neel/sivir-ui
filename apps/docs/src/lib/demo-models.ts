import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
import { ClaudeLogo, GeminiLogo, OpenAILogo } from '#lib/logos/index.js';

const minimal = { value: 'minimal', label: 'Minimal' };
const low = { value: 'low', label: 'Low' };
const medium = { value: 'medium', label: 'Medium' };
const high = { value: 'high', label: 'High' };
const xhigh = { value: 'xhigh', label: 'Extra high' };
const max = { value: 'max', label: 'Max' };
const allEfforts = [low, medium, high, xhigh, max];

/** The models that the docs, Studio, and Themes composers offer. */
export const demoModels: ModelSelectorOption[] = [
    {
        value: 'claude-opus-5.6',
        name: 'Claude Opus 5.6',
        provider: 'Anthropic',
        icon: ClaudeLogo,
        facts: [{ label: 'Context', value: '1M' }],
        efforts: allEfforts
    },
    {
        value: 'claude-fable-5.2',
        name: 'Claude Fable 5.2',
        provider: 'Anthropic',
        icon: ClaudeLogo,
        facts: [{ label: 'Context', value: '1M' }],
        efforts: allEfforts
    },
    {
        value: 'claude-sonnet-5.6',
        name: 'Claude Sonnet 5.6',
        provider: 'Anthropic',
        icon: ClaudeLogo,
        facts: [{ label: 'Context', value: '1M' }],
        efforts: allEfforts
    },
    {
        value: 'claude-haiku-5.5',
        name: 'Claude Haiku 5.5',
        provider: 'Anthropic',
        icon: ClaudeLogo,
        facts: [{ label: 'Context', value: '1M' }],
        efforts: allEfforts
    },
    {
        value: 'gpt-6.3-astra',
        name: 'GPT 6.3 Astra',
        provider: 'OpenAI',
        icon: OpenAILogo,
        facts: [{ label: 'Context', value: '1.05M' }],
        efforts: allEfforts
    },
    {
        value: 'gpt-6.2-sol',
        name: 'GPT 6.2 Sol',
        provider: 'OpenAI',
        icon: OpenAILogo,
        facts: [{ label: 'Context', value: '1.05M' }],
        efforts: allEfforts
    },
    {
        value: 'gpt-6.1-terra',
        name: 'GPT 6.1 Terra',
        provider: 'OpenAI',
        icon: OpenAILogo,
        facts: [{ label: 'Context', value: '1.05M' }],
        efforts: allEfforts
    },
    {
        value: 'gpt-6-luna',
        name: 'GPT 6 Luna',
        provider: 'OpenAI',
        icon: OpenAILogo,
        facts: [{ label: 'Context', value: '1.05M' }],
        efforts: allEfforts
    },
    {
        value: 'gemini-neon',
        name: 'Gemini Neon',
        provider: 'Google',
        icon: GeminiLogo,
        facts: [{ label: 'Context', value: '1M' }],
        efforts: [low, medium, high, xhigh]
    },
    {
        value: 'gemini-helium',
        name: 'Gemini Helium',
        provider: 'Google',
        icon: GeminiLogo,
        facts: [{ label: 'Context', value: '1M' }],
        efforts: [minimal, low, medium, high, xhigh]
    },
    {
        value: 'gemini-carbon',
        name: 'Gemini Carbon',
        provider: 'Google',
        icon: GeminiLogo,
        facts: [{ label: 'Context', value: '1M' }],
        efforts: [low, medium, high]
    }
];
