/**
 * StemRuntime for Web: renders StemJSON modules in the browser.
 * @packageDocumentation
 */

/**
 * The map provider of the runtime: MapLibre GL JS, which the runtime loads itself when the first map shows. The host brings only the style URLs.
 * A browser that cannot draw the map, or a style that cannot be had, makes `create` reject: the node shows its box with the place and a link.
 * @public
 */
export declare function createMapLibreProvider(options: StemMapLibreOptions): StemMapProvider;

/**
 * Defines the element as `tagName` (`stemjson-render` by default). A name that is taken is left as it is; where there is no DOM it does nothing.
 * The script-tag build calls it on load.
 * @public
 */
export declare function defineStemRenderElement(tagName?: string): void;

/**
 * What a service or a repository throws to fail an action: `code` and `message` reach the module as `@{id.code}` and `@{id.message}`.
 * @public
 */
export declare class StemActionError extends Error {
    readonly name = "StemActionError";
    readonly code: number;
    constructor(code: number, message?: string);
}

/** @public */
export declare interface StemCancellable {
    cancel(): void;
}

/** @public */
export declare type StemCapabilityCategory = 'network' | 'storage' | 'service' | 'timer' | 'subscription' | 'navigation' | 'dynamicCapability' | 'structural';

/**
 * What a module statically declares. `requires` and `hosts` are as a catalog listing names them.
 * @public
 */
export declare interface StemCapabilityManifest {
    readonly networkEndpoints: readonly string[];
    readonly dynamicEndpoints: boolean;
    readonly services: readonly string[];
    readonly storageKinds: readonly string[];
    readonly timerIntervals: readonly number[];
    readonly subscriptions: readonly string[];
    /** `network`, `service:<kind>`, `storage:<kind>`. */
    readonly requires: readonly string[];
    readonly hosts: readonly string[];
}

/**
 * What validation does with a module that declares a later minor spec revision than `supportedSpec`.
 * @public
 */
export declare const StemCompatibility: {
    readonly degrade: "degrade";
    readonly strict: "strict";
};

/** @public */
export declare type StemCompatibility = (typeof StemCompatibility)[keyof typeof StemCompatibility];

/**
 * A module: its text, its bytes or a blob of them. A URL instance means its contents.
 * @public
 */
export declare type StemData = string | ArrayBuffer | ArrayBufferView | Blob;

/**
 * A dependency key: the category and the kind a module names in `dependencies`.
 * @public
 */
export declare interface StemDependencyType {
    readonly category: 'service' | 'repository';
    readonly kind: string;
}

/**
 * Where the engine comes from. Default: `engine.wasm` next to the shell file.
 * @public
 */
export declare interface StemEngineOptions {
    /** URL of `engine.wasm`, its bytes, or a compiled module. */
    readonly engine?: URL | string | BufferSource | WebAssembly.Module;
}

/**
 * The size a render is laid out at: `auto` (the default), the page's element (`fill`), or a preset or a size scaled down to fit it (never up).
 *
 * `auto` follows the layout the module is made for (`context.layout`: a phone when it names none). The element's space, capped at a large
 * device of the class (a phone 440 by 956, a tablet 1376 by 1376) and centred, is what the module is laid out in: the box itself when it is
 * not bigger, never stretched beyond a real device. A box smaller than the class's smallest shows a note of the runtime's own and the module
 * sleeps (its timers do not tick). Nothing is scaled and no scroll is added. An element the page gave no height is as tall as a device of the
 * class, and never taller than the window; a height the page gave rules. While the frame is `auto` the element carries the attribute
 * `layout-state` (`fill`, `area` or `small`), written once it has a box, which a page may style or read. The attribute `layout` (`phone`,
 * `tablet`, `banner`, `widget`) says which class to keep room for while the module loads. A header or a banner slot should say `layout="banner"` or
 * give a height. Where a page sizes an element to its content (a table cell, an inline-block, a float, a flex item that does not grow, an absolute box) it is at
 * least 120 px wide and shows the note: give the element, or the wrapper that sizes it, a width, or `flex: 1` for a flex item (`width: 100%` on a
 * cell, or `table-layout: fixed`). A box narrower than the class shows the note
 * in the room the element has: give it a height, or a width that fits the class.
 * @public
 */
export declare type StemFrame = 'fill' | 'auto' | StemFramePreset | {
    readonly width: number;
    readonly height: number;
};

/**
 * The size of a preset frame: Studio's sizes.
 * @public
 */
export declare type StemFramePreset = 'phone' | 'tablet' | 'banner' | 'widget';

/** @public */
export declare interface StemIssue {
    /** `V016`, `S001`, … or null for an uncoded finding. */
    readonly code: string | null;
    readonly severity: StemIssueSeverity;
    /** JSON pointer or breadcrumb of ids; `/` when none. */
    readonly path: string;
    readonly message: string;
}

/**
 * Finding levels, low to high. `error` and `critical` block rendering.
 * @public
 */
export declare const StemIssueSeverity: {
    readonly bingo: 0;
    readonly info: 1;
    readonly note: 2;
    readonly warning: 3;
    readonly error: 4;
    readonly critical: 5;
};

/** @public */
export declare type StemIssueSeverity = (typeof StemIssueSeverity)[keyof typeof StemIssueSeverity];

/** @public */
export declare type StemJSONObject = {
    [key: string]: StemJSONValue;
};

/**
 * Plain JSON: every value that crosses the public boundary has this shape.
 * @public
 */
export declare type StemJSONValue = null | boolean | number | string | StemJSONValue[] | {
    [key: string]: StemJSONValue;
};

/**
 * A place, in degrees.
 * @public
 */
export declare interface StemMapCoordinate {
    readonly latitude: number;
    readonly longitude: number;
}

/**
 * What a provider is asked to make: the region and kind to show, and whether gestures are cooperative (the page scrolls, and the map
 * moves only with Ctrl or two fingers) because the map is smaller than the surface of the module.
 * @public
 */
export declare interface StemMapInit {
    readonly region: StemMapRegion;
    readonly kind: StemMapKind;
    readonly cooperative?: boolean;
}

/**
 * What the map looks like: a road map, satellite with roads, or satellite alone.
 * @public
 */
export declare type StemMapKind = 'standard' | 'hybrid' | 'imagery';

/**
 * The style URLs of a MapLibre provider. The host brings them (and the tiles, and any key in them); the runtime ships none.
 * @public
 */
export declare interface StemMapLibreOptions {
    /** The road map (the `standard` kind). */
    readonly styleUrl: string;
    /** The satellite map with roads, for `hybrid`; `styleUrl` is used when there is none. */
    readonly hybridStyleUrl?: string;
    /** The satellite map alone, for `imagery`; `styleUrl` is used when there is none. */
    readonly imageryStyleUrl?: string;
}

/**
 * Makes maps. `create` may reject: the node then shows its fallback box.
 * @public
 */
export declare interface StemMapProvider {
    create(container: HTMLElement, init: StemMapInit): StemMapView | Promise<StemMapView>;
}

/**
 * The part of the world a map shows: its centre and the full extent it spans, in degrees (as MapKit's region).
 * @public
 */
export declare interface StemMapRegion {
    readonly center: StemMapCoordinate;
    readonly latitudeDelta: number;
    readonly longitudeDelta: number;
}

/**
 * One live map in `container`.
 * @public
 */
export declare interface StemMapView {
    setRegion(region: StemMapRegion): void;
    setKind(kind: StemMapKind): void;
    /** The pin: `content` is the module's own view of it; `null` removes the pin. */
    setAnnotation(a: {
        coordinate: StemMapCoordinate;
        title?: string;
        content: HTMLElement;
    } | null): void;
    /** `listener` hears the region the map shows after the user moved it; the returned function stops it. */
    onRegionChange(listener: (region: StemMapRegion) => void): () => void;
    /** Cooperative gestures on or off, when the size of the map against its surface changes. */
    setCooperative?(on: boolean): void;
    /** `listener` hears why the map cannot go on after it was made (its WebGL context was lost, a style it switched to failed); the node then shows its box. `again`: a new map may work (a context a browser dropped), so the node tries when its box is next on screen. */
    onFailure?(listener: (why: string, again?: boolean) => void): () => void;
    /** Ends the map and frees what it holds (its WebGL context). */
    destroy(): void;
}

/** @public */
export declare interface StemMountOptions {
    /** `phone` 393×852, `tablet` 820×1180, `banner` 393×120, `widget` 240×240, or a size; `auto` (default) follows the module's own layout; `fill` is the element's own box. */
    readonly frame?: StemFrame;
    /** `auto` (default) follows the page. */
    readonly colorScheme?: 'auto' | 'light' | 'dark';
    /** A category, or a number that scales the `large` sizes. */
    readonly textScale?: number | StemTextSize;
    /** Nonce for the `<style>` fallback on a page whose CSP refuses constructed stylesheets. */
    readonly styleNonce?: string;
    /** `true`: each pushed screen adds a browser History entry and the browser's Back takes it down. Default `false`; it does nothing in an iframe or for the second render of a page that asks. Read when the render is mounted. */
    readonly history?: boolean;
    /** `false`: the module's tones are not played (haptics are). Default `true`. */
    readonly sounds?: boolean;
}

/**
 * The key of a provider: what `register` takes after a provider (a service key takes a service class).
 * @public
 */
export declare interface StemProviderKey {
    readonly category: 'provider';
    readonly kind: 'map';
}

/**
 * The provider key of a map, for `runtime.register`.
 * @public
 */
export declare const StemProviderType: {
    readonly map: StemProviderKey;
};

/**
 * A module that validated, ready to be shown in an element.
 * @public
 */
export declare class StemRender {
    /** The findings that did not stop it from rendering. */
    readonly diagnostics: StemValidationReport;
    private constructor();
    /**
     * Shows the module in `element`, which gets an open shadow root. A render is shown in one place: a second mount takes
     * the first down. The mount stays until `unmount`, `kill` or `dispose`, whether or not the element is still in the page.
     * Called while an update of a module is applied, it is done right after the update.
     */
    mount(element: Element, options?: StemMountOptions): void;
    /** Takes the mount down. The module's state and what it started go on: use `kill` to end them. */
    unmount(): void;
}

/**
 * Shows a module in the page: `src` names it, or `render` is one the host validated. The last one written wins.
 * `frame`, `color-scheme`, `text-scale` and `sounds` are read from the attributes and change what is shown at once.
 * `sounds` and `history` take `on` or `off`, and an attribute with no value means on (`history="false"` is on too); `sounds` defaults to on and `history` to off.
 * `history` is read when the render is mounted: changing it later does nothing until the next mount.
 * Events, bubbling: `stemjson-ready` (`detail.render`) and `stemjson-error` (`detail.report`).
 * @public
 */
export declare interface StemRenderElement extends HTMLElement {
    /** A render the host validated and owns, shown in this element; `null` shows nothing. Setting it ends what `src` showed. */
    render: StemRender | null;
    /** How the render is shown: `frame`, `colorScheme`, `textScale`, `styleNonce`, `sounds`, `history`. An attribute that is set wins over it. Assign a new object to change it. */
    options: StemMountOptions;
    /** The runtime of the `src` form, which the element makes and disposes; none in the `render` form. */
    readonly runtime: StemRuntime | null;
    connectedCallback(): void;
    disconnectedCallback(): void;
    attributeChangedCallback(name: string, was: string | null, value: string | null): void;
}

/**
 * The element's constructor.
 * @public
 */
export declare const StemRenderElement: {
    new (): StemRenderElement;
    readonly prototype: StemRenderElement;
    readonly observedAttributes: readonly string[];
};

/**
 * The events an element raises on itself.
 * @public
 */
export declare type StemRenderEventName = 'stemjson-ready' | 'stemjson-error';

/**
 * A repository of the host: one instance per module and dependency, made on the first call. A method it does not have
 * fails the action. Each takes the `params` of the action as plain JSON, and a `signal` that is aborted when the call is
 * cancelled; `create`, `read`, `update` and `delete` answer plain JSON, `null` for none. Closing a screen does not abort
 * the signal of a `create`, `update` or `delete` that has started.
 * @public
 */
export declare interface StemRepository {
    create?(input: unknown, signal: AbortSignal): Promise<unknown> | unknown;
    read?(input: unknown, signal: AbortSignal): Promise<unknown> | unknown;
    update?(input: unknown, signal: AbortSignal): Promise<unknown> | unknown;
    delete?(input: unknown, signal: AbortSignal): Promise<unknown> | unknown;
    /**
     * The values of a `listen`, each plain JSON. When it stops, `signal` is aborted and `return()` is called: another
     * `listen` of the dependency, the end of the module, or its element leaving the page. While the element is out of the
     * page nothing is read; when it is back, `listen` is called again with a new signal. An `async *` method that waits
     * gets `return()` only with its next value, so give `signal` to what it waits for.
     */
    listen?(params: unknown, signal: AbortSignal): AsyncIterable<unknown>;
}

/**
 * The repository class the host registers: `id` is the dependency's id with the namespace of the data before it
 * (`namespace.id`) where there is one, `config` its `config` as the module wrote it, `{}` for none.
 * @public
 */
export declare interface StemRepositoryClass {
    new (id: string, config: object): StemRepository;
}

/**
 * The repository kinds a host serves, and `custom` for a kind of the host's own.
 * @public
 */
export declare const StemRepositoryType: {
    readonly firebase: StemDependencyType;
    readonly ai: StemDependencyType;
} & {
    custom: (kind: string) => StemDependencyType;
};

/**
 * Success or failure, with the value or the error.
 * @public
 */
export declare type StemResult<T, E> = {
    readonly ok: true;
    readonly value: T;
} | {
    readonly ok: false;
    readonly error: E;
};

/**
 * Validates, audits and renders StemJSON modules.
 * @public
 */
export declare class StemRuntime {
    /**
     * Loads and initialises the engine once per page. Idempotent: the options of the first call apply.
     * Rejects when the engine cannot load; a later call tries again.
     */
    static ready(options?: StemEngineOptions): Promise<void>;
    /**
     * Sets the licence key, in any order with `ready()`. Call it on every page load: nothing is stored.
     * A key that does not fit this page changes nothing and raises no error.
     */
    static license(key: string): void;
    /** Where the watermark sits on a page without a licence; `bottomTrailing` by default. */
    static watermarkPosition(position: StemWatermarkPosition): void;
    /** StemJSON spec revision this runtime implements. Available before the engine is ready. */
    readonly supportedSpec: string;
    constructor();
    /** How validation treats a module that declares a later minor revision than `supportedSpec`; `degrade` by default. */
    compatibility(mode: StemCompatibility): this;
    /** Renders shown in a surface that is part of the host's own navigation: modules draw no stack of their own. Read when a module is validated. */
    navigationEmbedded(embedded?: boolean): this;
    /**
     * Makes a class of the host the service or the repository of a kind, as on iOS (`StemServiceType`,
     * `StemRepositoryType`): call it before the modules that name the kind are validated, and a second call for the kind
     * replaces the first. Modules validated before keep what they had.
     */
    register(type: StemServiceClass | StemRepositoryClass, as: StemDependencyType): this;
    /** Makes `provider` the map of the modules of this runtime (`StemProviderType.map`); `createMapLibreProvider` makes one. Modules validated before keep what they had. */
    register(provider: StemMapProvider, as: StemProviderKey): this;
    /** Checks a module and, when nothing in it stops it, makes it ready to render. Resolves to a report for every cause of failure. */
    validate(data: StemData | URL, options?: StemValidateOptions): Promise<StemResult<StemRender, StemValidationReport>>;
    /** Decodes a module and inspects what it declares, without starting anything or making any storage. */
    audit(data: StemData | URL, policy?: StemSecurityPolicy): Promise<StemResult<StemSecurityReport, StemValidationReport>>;
    /** Ends a module of this runtime: it shows nothing, what it started is cancelled, its state is freed and its streams end. */
    kill(render: StemRender): Promise<void>;
    /** Tells `handler` what a state key of the module holds now, and after each change; a key the module does not have says nothing. */
    subscribe(to: string, render: StemRender, handler: (value: StemJSONValue) => void): StemCancellable;
    /** `subscribe` as an async iterator; `return()` cancels. It ends when the render is killed, replaced or disposed, and at once on one that is not live. */
    stream(key: string, render: StemRender): AsyncIterableIterator<StemJSONValue>;
    /** Tells every module on the page that listens for `event`, in any runtime. Strings in `data` are StemJSON value text: quote host text as 'single-quoted'. */
    trigger(event: string, data: StemJSONValue): void;
    /** Frees the runtime: its renders are taken down, what it started is cancelled, its reads end and its state is freed. It cannot validate again. */
    dispose(): void;
}

/** @public */
export declare interface StemSecurityFinding {
    readonly code: string;
    readonly severity: StemSecuritySeverity;
    readonly category: StemCapabilityCategory;
    readonly message: string;
    readonly location: string;
    readonly evidence: Readonly<Record<string, string>>;
}

/**
 * Tunes which declared capabilities count as safe.
 * @public
 */
export declare interface StemSecurityPolicy {
    /** Prefix match. */
    readonly allowedEndpoints?: readonly string[];
    readonly allowedServices?: readonly string[];
    /** Default 0.05. */
    readonly minIntervalSeconds?: number;
    readonly maxComponents?: number | null;
    /** True: no findings, the manifest is kept. */
    readonly trustedSource?: boolean;
    /** The namespace the host passes to `validate`; unset or empty raises S012. */
    readonly hostNamespace?: string | null;
}

/** @public */
export declare interface StemSecurityReport {
    readonly findings: readonly StemSecurityFinding[];
    readonly manifest: StemCapabilityManifest;
    /** Null with no findings. */
    readonly highestSeverity: StemSecuritySeverity | null;
}

/**
 * Severity of a static security finding, low to high.
 * @public
 */
export declare const StemSecuritySeverity: {
    readonly info: 0;
    readonly low: 1;
    readonly medium: 2;
    readonly high: 3;
    readonly critical: 4;
};

/** @public */
export declare type StemSecuritySeverity = (typeof StemSecuritySeverity)[keyof typeof StemSecuritySeverity];

/**
 * A service of the host: one instance per module and dependency, made on the first call.
 * @public
 */
export declare interface StemService {
    readonly id: string;
    /** The `params` of the action as plain JSON; the answer must be plain JSON, `null` for none. `signal` is aborted when the call is cancelled. */
    execute(input: unknown, signal: AbortSignal): Promise<unknown> | unknown;
}

/**
 * The class the host registers: `id` is the dependency's id with the namespace of the data before it (`namespace.id`)
 * where there is one, `config` its `config` as the module wrote it, `{}` for none.
 * @public
 */
export declare interface StemServiceClass {
    new (id: string, config: object): StemService;
}

/**
 * The service keys of the iOS runtime, and `custom` for a kind of the host's own.
 * @public
 */
export declare const StemServiceType: {
    readonly push: StemDependencyType;
    readonly audio: StemDependencyType;
    readonly analytics: StemDependencyType;
    readonly biometrics: StemDependencyType;
    readonly camera: StemDependencyType;
    readonly contacts: StemDependencyType;
    readonly location: StemDependencyType;
    readonly deepLink: StemDependencyType;
    readonly calendar: StemDependencyType;
    readonly health: StemDependencyType;
} & {
    custom: (kind: string) => StemDependencyType;
};

/**
 * Dynamic Type categories, smallest first.
 * @public
 */
export declare type StemTextSize = 'xSmall' | 'small' | 'medium' | 'large' | 'xLarge' | 'xxLarge' | 'xxxLarge' | 'accessibility1' | 'accessibility2' | 'accessibility3' | 'accessibility4' | 'accessibility5';

/** @public */
export declare interface StemValidateOptions {
    /** A stable id per module: its stores are opened under it, so two modules never share one. */
    readonly namespace?: string;
    /** Severities that neither report nor fail the validation. */
    readonly ignore?: readonly StemIssueSeverity[];
    /** Ends the read of a URL; the call then resolves to a failure report. */
    readonly signal?: AbortSignal;
}

/**
 * The findings of a validation, as the core reports them.
 * @public
 */
export declare class StemValidationReport extends Error {
    readonly issues: readonly StemIssue[];
    constructor(issues: readonly StemIssue[]);
    /** Header with the counts, then `SEVERITY | path | [code] message`; empty with no findings. */
    toString(): string;
}

/**
 * The corner of a surface the watermark sits in: leading and trailing follow the text direction.
 * @public
 */
export declare type StemWatermarkPosition = 'bottomTrailing' | 'bottomLeading' | 'topTrailing' | 'topLeading';

export { }
