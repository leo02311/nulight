declare module 'astro:content' {
	interface Render {
		'.md': Promise<{
			Content: import('astro').MarkdownInstance<{}>['Content'];
			headings: import('astro').MarkdownHeading[];
			remarkPluginFrontmatter: Record<string, any>;
		}>;
	}
}

declare module 'astro:content' {
	export { z } from 'astro/zod';
	export type CollectionEntry<C extends keyof typeof entryMap> =
		(typeof entryMap)[C][keyof (typeof entryMap)[C]];

	// TODO: Remove this when having this fallback is no longer relevant. 2.3? 3.0? - erika, 2023-04-04
	/**
	 * @deprecated
	 * `astro:content` no longer provide `image()`.
	 *
	 * Please use it through `schema`, like such:
	 * ```ts
	 * import { defineCollection, z } from "astro:content";
	 *
	 * defineCollection({
	 *   schema: ({ image }) =>
	 *     z.object({
	 *       image: image(),
	 *     }),
	 * });
	 * ```
	 */
	export const image: never;

	// This needs to be in sync with ImageMetadata
	export type ImageFunction = () => import('astro/zod').ZodObject<{
		src: import('astro/zod').ZodString;
		width: import('astro/zod').ZodNumber;
		height: import('astro/zod').ZodNumber;
		format: import('astro/zod').ZodUnion<
			[
				import('astro/zod').ZodLiteral<'png'>,
				import('astro/zod').ZodLiteral<'jpg'>,
				import('astro/zod').ZodLiteral<'jpeg'>,
				import('astro/zod').ZodLiteral<'tiff'>,
				import('astro/zod').ZodLiteral<'webp'>,
				import('astro/zod').ZodLiteral<'gif'>,
				import('astro/zod').ZodLiteral<'svg'>
			]
		>;
	}>;

	type BaseSchemaWithoutEffects =
		| import('astro/zod').AnyZodObject
		| import('astro/zod').ZodUnion<import('astro/zod').AnyZodObject[]>
		| import('astro/zod').ZodDiscriminatedUnion<string, import('astro/zod').AnyZodObject[]>
		| import('astro/zod').ZodIntersection<
				import('astro/zod').AnyZodObject,
				import('astro/zod').AnyZodObject
		  >;

	type BaseSchema =
		| BaseSchemaWithoutEffects
		| import('astro/zod').ZodEffects<BaseSchemaWithoutEffects>;

	export type SchemaContext = { image: ImageFunction };

	type BaseCollectionConfig<S extends BaseSchema> = {
		schema?: S | ((context: SchemaContext) => S);
	};
	export function defineCollection<S extends BaseSchema>(
		input: BaseCollectionConfig<S>
	): BaseCollectionConfig<S>;

	type EntryMapKeys = keyof typeof entryMap;
	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidEntrySlug<C extends EntryMapKeys> = AllValuesOf<(typeof entryMap)[C]>['slug'];

	export function getEntryBySlug<
		C extends keyof typeof entryMap,
		E extends ValidEntrySlug<C> | (string & {})
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E
	): E extends ValidEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getCollection<C extends keyof typeof entryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E
	): Promise<E[]>;
	export function getCollection<C extends keyof typeof entryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown
	): Promise<CollectionEntry<C>[]>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof typeof entryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	const entryMap: {
		"news": {
"news0.md": {
  id: "news0.md",
  slug: "news0",
  body: string,
  collection: "news",
  data: any
} & { render(): Render[".md"] },
"news1.md": {
  id: "news1.md",
  slug: "news1",
  body: string,
  collection: "news",
  data: any
} & { render(): Render[".md"] },
"news2.md": {
  id: "news2.md",
  slug: "news2",
  body: string,
  collection: "news",
  data: any
} & { render(): Render[".md"] },
"news3.md": {
  id: "news3.md",
  slug: "news3",
  body: string,
  collection: "news",
  data: any
} & { render(): Render[".md"] },
},
"pages": {
"about.md": {
  id: "about.md",
  slug: "about",
  body: string,
  collection: "pages",
  data: InferEntrySchema<"pages">
} & { render(): Render[".md"] },
"contact.md": {
  id: "contact.md",
  slug: "contact",
  body: string,
  collection: "pages",
  data: InferEntrySchema<"pages">
} & { render(): Render[".md"] },
"index.md": {
  id: "index.md",
  slug: "index",
  body: string,
  collection: "pages",
  data: InferEntrySchema<"pages">
} & { render(): Render[".md"] },
"product.md": {
  id: "product.md",
  slug: "product",
  body: string,
  collection: "pages",
  data: InferEntrySchema<"pages">
} & { render(): Render[".md"] },
},
"product": {
"彩繪鑲嵌玻璃1.md": {
  id: "彩繪鑲嵌玻璃1.md",
  slug: "彩繪鑲嵌玻璃1",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩繪鑲嵌玻璃2.md": {
  id: "彩繪鑲嵌玻璃2.md",
  slug: "彩繪鑲嵌玻璃2",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩繪鑲嵌玻璃3.md": {
  id: "彩繪鑲嵌玻璃3.md",
  slug: "彩繪鑲嵌玻璃3",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩繪鑲嵌玻璃4.md": {
  id: "彩繪鑲嵌玻璃4.md",
  slug: "彩繪鑲嵌玻璃4",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩繪鑲嵌玻璃5.md": {
  id: "彩繪鑲嵌玻璃5.md",
  slug: "彩繪鑲嵌玻璃5",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩色玻璃馬賽克1.md": {
  id: "彩色玻璃馬賽克1.md",
  slug: "彩色玻璃馬賽克1",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩色玻璃馬賽克2.md": {
  id: "彩色玻璃馬賽克2.md",
  slug: "彩色玻璃馬賽克2",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩色玻璃馬賽克3.md": {
  id: "彩色玻璃馬賽克3.md",
  slug: "彩色玻璃馬賽克3",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩色玻璃馬賽克4.md": {
  id: "彩色玻璃馬賽克4.md",
  slug: "彩色玻璃馬賽克4",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩色玻璃馬賽克5.md": {
  id: "彩色玻璃馬賽克5.md",
  slug: "彩色玻璃馬賽克5",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"彩色玻璃馬賽克6.md": {
  id: "彩色玻璃馬賽克6.md",
  slug: "彩色玻璃馬賽克6",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃1.md": {
  id: "熔合燒窯玻璃1.md",
  slug: "熔合燒窯玻璃1",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃10.md": {
  id: "熔合燒窯玻璃10.md",
  slug: "熔合燒窯玻璃10",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃2.md": {
  id: "熔合燒窯玻璃2.md",
  slug: "熔合燒窯玻璃2",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃3.md": {
  id: "熔合燒窯玻璃3.md",
  slug: "熔合燒窯玻璃3",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃4.md": {
  id: "熔合燒窯玻璃4.md",
  slug: "熔合燒窯玻璃4",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃5.md": {
  id: "熔合燒窯玻璃5.md",
  slug: "熔合燒窯玻璃5",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃6.md": {
  id: "熔合燒窯玻璃6.md",
  slug: "熔合燒窯玻璃6",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃7.md": {
  id: "熔合燒窯玻璃7.md",
  slug: "熔合燒窯玻璃7",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃8.md": {
  id: "熔合燒窯玻璃8.md",
  slug: "熔合燒窯玻璃8",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
"熔合燒窯玻璃9.md": {
  id: "熔合燒窯玻璃9.md",
  slug: "熔合燒窯玻璃9",
  body: string,
  collection: "product",
  data: InferEntrySchema<"product">
} & { render(): Render[".md"] },
},

	};

	type ContentConfig = typeof import("../src/content/config");
}
