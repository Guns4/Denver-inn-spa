/**
 * Global type overrides for packages that lack proper TypeScript `exports`
 * or `types` fields in their package.json under `moduleResolution: bundler`.
 *
 * These declarations allow TypeScript to resolve the imports without errors
 * while leveraging the actual runtime code from node_modules.
 */

// @supabase/ssr — v0.8.0 has no `exports` or `types` field.
// Real types live in dist/main/*.d.ts
declare module '@supabase/ssr' {
    import type { SupabaseClient, SupabaseClientOptions } from '@supabase/supabase-js';

    export type CookieOptions = {
        name?: string;
        maxAge?: number;
        domain?: string;
        path?: string;
        expires?: Date;
        httpOnly?: boolean;
        secure?: boolean;
        sameSite?: 'strict' | 'lax' | 'none' | boolean;
    };

    export type CookieMethods = {
        get?: (name: string) => string | null | undefined;
        set?: (name: string, value: string, options?: CookieOptions) => void;
        remove?: (name: string, options?: CookieOptions) => void;
    };

    export type CookieMethodsServer = {
        get(name: string): string | undefined;
        set(name: string, value: string, options: CookieOptions): void;
        remove(name: string, options: CookieOptions): void;
    };

    export function createBrowserClient<Database = unknown>(
        supabaseUrl: string,
        supabaseKey: string,
        options?: SupabaseClientOptions<string> & { cookies?: CookieMethods }
    ): SupabaseClient<Database>;

    export function createServerClient<Database = unknown>(
        supabaseUrl: string,
        supabaseKey: string,
        options: SupabaseClientOptions<string> & { cookies: CookieMethodsServer }
    ): SupabaseClient<Database>;
}
