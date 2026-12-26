import type { ButtonProps } from '@sivir-ui/svelte/components/button';
import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import Root from './attachment.svelte';
import Drop from './attachment-drop.svelte';
import Item from './attachment-item.svelte';
import List from './attachment-list.svelte';
import Name from './attachment-name.svelte';
import Preview from './attachment-preview.svelte';
import Remove from './attachment-remove.svelte';
import Retry from './attachment-retry.svelte';
import Status from './attachment-status.svelte';
import Trigger from './attachment-trigger.svelte';

export type AttachmentRejectionCode =
    | 'duplicate-file'
    | 'file-invalid-type'
    | 'file-too-large'
    | 'too-many-files';

export type AttachmentRejection = {
    file: File;
    code: AttachmentRejectionCode;
    reason: string;
};

export type AttachmentStatus = 'ready' | 'uploading' | 'complete' | 'error';

export type AttachmentVariant = 'tiles' | 'tuck';

export type AttachmentProps = {
    files?: File[];
    /** Tiles sit inside the composer card. Tuck slides the files behind the edge below them. */
    variant?: AttachmentVariant;
    accept?: string;
    multiple?: boolean;
    maxFiles?: number;
    maxSize?: number;
    disabled?: boolean;
    /** Attaches files pasted into any focused element inside the root. */
    addOnPaste?: boolean;
    onReject?: (rejections: AttachmentRejection[]) => void;
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type AttachmentTriggerProps = {
    class?: string;
    children?: Snippet;
    element?: HTMLButtonElement | HTMLAnchorElement;
    onclick?: (event: MouseEvent) => void;
    variant?: ButtonProps['variant'];
    size?: ButtonProps['size'];
} & Omit<HTMLButtonAttributes, 'children' | 'class' | 'type' | 'onclick'>;

export type AttachmentListProps = {
    /** Shows these files instead of the Root's. Needs no Root, and nothing can be removed. */
    files?: File[];
    /** Defaults to the Root's variant. */
    variant?: AttachmentVariant;
    label?: string;
    class?: string;
    children?: Snippet<[File]>;
} & Omit<HTMLAttributes<HTMLUListElement>, 'children' | 'class'>;

export type AttachmentItemProps = {
    file: File;
    status?: AttachmentStatus;
    progress?: number;
    error?: string;
    onRemove?: (file: File) => void;
    /** Shows a retry button when the upload fails. */
    onRetry?: (file: File) => void;
    removable?: boolean;
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type AttachmentPreviewProps = {
    class?: string;
    /** Replaces the image, text, or icon taken from the file. */
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type AttachmentNameProps = {
    class?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'class'>;

export type AttachmentStatusProps = {
    class?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type AttachmentRemoveProps = {
    class?: string;
    onclick?: (event: MouseEvent) => void;
} & Omit<HTMLButtonAttributes, 'children' | 'class' | 'type' | 'onclick'>;

export type AttachmentRetryProps = {
    class?: string;
    onclick?: (event: MouseEvent) => void;
} & Omit<HTMLButtonAttributes, 'children' | 'class' | 'type' | 'onclick'>;

export type AttachmentDropProps = {
    class?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export { Drop, Item, List, Name, Preview, Remove, Retry, Root, Status, Trigger };
