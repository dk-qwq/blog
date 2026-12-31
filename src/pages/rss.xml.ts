import path from "node:path";
import rss from "@astrojs/rss";
import { isLandingArticle } from "@utils/content-paths";
import { getSortedPosts } from "@utils/content-utils";
import { getPostUrlBySlug, url } from "@utils/url-utils";
import type { APIContext, ImageMetadata } from "astro";
import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";
import { siteConfig } from "@/config";

const parser = new MarkdownIt();
const images = import.meta.glob<ImageMetadata>(
	"/src/content/posts/**/*.{avif,gif,jpeg,jpg,png,webp}",
	{ eager: true, import: "default" },
);

function feedImage(src: string, filePath: string | undefined, site: URL) {
	if (!src || /^https?:/i.test(src)) return src;
	if (src.startsWith("/")) return new URL(src, site).href;
	if (!filePath) throw new Error("RSS post file path missing");
	const relative = new URL(
		src,
		`https://local.invalid/${filePath.replaceAll("\\", "/")}`,
	);
	const asset =
		images[path.posix.normalize(decodeURIComponent(relative.pathname))];
	if (!asset) throw new Error(`Unresolved RSS image in ${filePath} (${src})`);
	return new URL(asset.src + relative.search + relative.hash, site).href;
}

function stripInvalidXmlChars(str: string): string {
	return str.replace(
		// biome-ignore lint/suspicious/noControlCharactersInRegex: https://www.w3.org/TR/xml/#charsets
		/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F\uFDD0-\uFDEF\uFFFE\uFFFF]/g,
		"",
	);
}

export async function GET(context: APIContext) {
	const blog = await getSortedPosts();
	const site = new URL(url("/"), context.site ?? import.meta.env.SITE);

	return rss({
		title: siteConfig.title,
		description: siteConfig.subtitle || "No description",
		site,
		items: blog
			.filter((post) => !isLandingArticle(post.id))
			.map((post) => {
				const content =
					typeof post.body === "string" ? post.body : String(post.body || "");
				const cleanedContent = stripInvalidXmlChars(content);
				return {
					title: post.data.title,
					pubDate: post.data.published,
					description: post.data.description || "",
					link: getPostUrlBySlug(post.id),
					content: sanitizeHtml(parser.render(cleanedContent), {
						transformTags: {
							img: (tagName, attribs) => ({
								tagName,
								attribs: {
									...attribs,
									src: feedImage(attribs.src ?? "", post.filePath, site),
								},
							}),
						},
						allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]),
					}),
				};
			}),
		customData: `<language>${siteConfig.lang.replace("_", "-")}</language>`,
	});
}
