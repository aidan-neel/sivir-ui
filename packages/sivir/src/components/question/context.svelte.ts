import { createContext } from '@sivir-ui/svelte/utils';
import type { QuestionAnswer, QuestionStatus, QuestionType } from '.';

export type QuestionContext = {
    readonly type: QuestionType;
    readonly answer: QuestionAnswer;
    readonly status: QuestionStatus;
    readonly disabled: boolean;
    readonly busy: boolean;
    readonly required: boolean;
    readonly canSubmit: boolean;
    readonly validationMessage: string;
    readonly errorMessage: string;
    /** The answer text that matches none of the options. */
    readonly other: string;
    readonly name: string;
    errorPlaced: boolean;
    register: (value: () => string) => () => void;
    registerCancel: (cancel: () => void) => () => void;
    isSelected: (value: string) => boolean;
    select: (value: string) => void;
    setText: (value: string) => void;
    setOther: (value: string) => void;
    submit: () => void;
    cancel: (event: MouseEvent) => void;
};

const { set: setQuestionContext, get: getQuestionContext } =
    createContext<QuestionContext>('question');

export { getQuestionContext, setQuestionContext };
