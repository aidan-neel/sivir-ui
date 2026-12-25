import { getContext, hasContext, setContext } from 'svelte';
import type { AttachmentStatus, AttachmentVariant } from '.';

export type AttachmentDrag = {
    count: number;
    rejection: string | undefined;
};

export type AttachmentContext = {
    files: File[];
    readonly disabled: boolean;
    readonly variant: AttachmentVariant;
    readonly drag: AttachmentDrag | undefined;
    open: () => void;
    remove: (file: File) => void;
};

export type AttachmentListContext = {
    readonly variant: AttachmentVariant;
};

export type AttachmentItemContext = {
    readonly variant: AttachmentVariant;
    readonly file: File;
    readonly status: AttachmentStatus;
    readonly progress: number | undefined;
    readonly error: string | undefined;
    readonly removable: boolean;
    readonly retryable: boolean;
    remove: () => void;
    retry: () => void;
};

const rootKey = Symbol('sivir.attachment');
const listKey = Symbol('sivir.attachment-list');
const itemKey = Symbol('sivir.attachment-item');

function setAttachmentContext(context: AttachmentContext) {
    return setContext(rootKey, context);
}

function getAttachmentContext() {
    if (!hasContext(rootKey)) {
        throw new Error('Attachment components must be used within <Attachment.Root>.');
    }

    return getContext<AttachmentContext>(rootKey);
}

function findAttachmentContext() {
    return getContext<AttachmentContext | undefined>(rootKey);
}

function setAttachmentListContext(context: AttachmentListContext) {
    return setContext(listKey, context);
}

function findAttachmentListContext() {
    return getContext<AttachmentListContext | undefined>(listKey);
}

function setAttachmentItemContext(context: AttachmentItemContext) {
    return setContext(itemKey, context);
}

function getAttachmentItemContext() {
    if (!hasContext(itemKey)) {
        throw new Error('Attachment item parts must be used within <Attachment.Item>.');
    }

    return getContext<AttachmentItemContext>(itemKey);
}

export {
    findAttachmentContext,
    findAttachmentListContext,
    getAttachmentContext,
    getAttachmentItemContext,
    setAttachmentContext,
    setAttachmentItemContext,
    setAttachmentListContext
};
