/**
 * Ambient module overrides for packages where the VS Code TS language server
 * fails to resolve types due to `moduleResolution: bundler` cache issues.
 *
 * The build passes clean — these declarations suppress IDE false-positive errors.
 * Source types are proxied from the actual installed package declarations.
 */

// lenis — types live in node_modules/lenis/dist/lenis.d.ts
// The `exports` field has `"types"` defined, but the TS server sometimes misses it.
declare module 'lenis' {
    interface LenisOptions {
        lerp?: number;
        duration?: number;
        smoothWheel?: boolean;
        smoothTouch?: boolean;
        normalizeWheel?: boolean;
        orientation?: 'vertical' | 'horizontal';
        gestureOrientation?: 'vertical' | 'horizontal' | 'both';
        wrapper?: Window | HTMLElement;
        content?: HTMLElement;
        wheelEventsTarget?: Window | HTMLElement;
        eventsTarget?: Window | HTMLElement;
        syncTouch?: boolean;
        syncTouchLerp?: number;
        touchInertiaMultiplier?: number;
        easing?: (t: number) => number;
        infinite?: boolean;
    }

    class Lenis {
        constructor(options?: LenisOptions);
        raf(time: number): void;
        destroy(): void;
        scroll: number;
        limit: number;
        velocity: number;
        direction: 1 | -1;
        progress: number;
        isScrolling: boolean | 'smooth' | 'native';
        isStopped: boolean;
        on(event: string, callback: (...args: unknown[]) => void): () => void;
        off(event: string, callback: (...args: unknown[]) => void): void;
        stop(): void;
        start(): void;
        scrollTo(target: string | number | HTMLElement, options?: {
            offset?: number;
            immediate?: boolean;
            lock?: boolean;
            duration?: number;
            easing?: (t: number) => number;
            lerp?: number;
            onComplete?: (lenis: Lenis) => void;
            force?: boolean;
            programmatic?: boolean;
        }): void;
    }

    export default Lenis;
    export type { LenisOptions };
}

// clsx — types live in node_modules/clsx/clsx.d.ts
declare module 'clsx' {
    type ClassValue = ClassArray | ClassDictionary | string | number | bigint | null | boolean | undefined;
    type ClassDictionary = Record<string, unknown>;
    type ClassArray = ClassValue[];
    export function clsx(...inputs: ClassValue[]): string;
    export type { ClassValue };
    export default clsx;
}

// tailwind-merge — types live in node_modules/tailwind-merge/dist/types.d.ts
declare module 'tailwind-merge' {
    export function twMerge(...classLists: (string | undefined | null | false)[]): string;
    export function twJoin(...classLists: (string | undefined | null | false)[]): string;
    export function extendTailwindMerge(config: Record<string, unknown>): typeof twMerge;
}

// sonner — toast library
declare module 'sonner' {
    type ToastPosition =
        | 'top-left' | 'top-center' | 'top-right'
        | 'bottom-left' | 'bottom-center' | 'bottom-right';

    interface ToastOptions {
        duration?: number;
        position?: ToastPosition;
        icon?: React.ReactNode | string;
        description?: string;
        action?: { label: string; onClick: () => void };
        cancel?: { label: string; onClick: () => void };
        id?: string | number;
        unstyled?: boolean;
        classNames?: {
            toast?: string;
            title?: string;
            description?: string;
            icon?: string;
            actionButton?: string;
            cancelButton?: string;
        };
    }

    interface ToasterProps {
        position?: ToastPosition;
        expand?: boolean;
        richColors?: boolean;
        gap?: number;
        closeButton?: boolean;
        duration?: number;
        visibleToasts?: number;
        toastOptions?: ToastOptions;
        theme?: 'light' | 'dark' | 'system';
        className?: string;
        offset?: string | number;
    }

    export function Toaster(props: ToasterProps): JSX.Element;

    export const toast: {
        (message: string, options?: ToastOptions): string | number;
        success(message: string, options?: ToastOptions): string | number;
        error(message: string, options?: ToastOptions): string | number;
        info(message: string, options?: ToastOptions): string | number;
        warning(message: string, options?: ToastOptions): string | number;
        loading(message: string, options?: ToastOptions): string | number;
        dismiss(id?: string | number): void;
        promise<T>(
            promise: Promise<T>,
            options: {
                loading: string;
                success: string | ((data: T) => string);
                error: string | ((err: unknown) => string);
            } & ToastOptions
        ): Promise<T>;
    };
}

