/**
 * Simplified HTML fallback for external images that fail to load.
 * Displays a centered message with a link to open the image in a new tab.
 */
export function getImageErrorFallbackHtml(src: string): string {
	return `<div class="image-error-content">
		<span>无法显示图片</span>
		<a href="${src}" target="_blank" rel="noopener noreferrer">（打开链接）</a>
	</div>`;
}
