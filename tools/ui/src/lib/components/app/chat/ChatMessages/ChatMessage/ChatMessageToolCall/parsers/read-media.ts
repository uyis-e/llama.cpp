import { FILE_PATH_SEPARATOR_REGEX, NEWLINE } from '$lib/constants';
import {
	PREFIX_FILE,
	PREFIX_MIME,
	PREFIX_SIZE,
	LEGACY_PREFIX_MIME,
	LEGACY_PREFIX_SIZE,
	READ_MEDIA_SIZE_REGEX
} from '$lib/constants/read-media';
import type { AgenticSection } from '$lib/types';

export interface ReadMediaMeta {
	fileName: string;
	path: string;
	sizeBytes?: number;
	mimeType?: string;
}

/**
 * Parse read_media tool result to extract metadata.
 * Expected format (after extractBase64Attachments processing):
 *   File: /path/to/file.png
 *   Size: 12345 bytes
 *   MIME: image/png
 *   [Attachment saved: mcp-attachment-xxx.png]
 *
 * The data URI line is replaced by the attachment marker by
 * agenticStore.extractBase64Attachments before storage.
 */
export function parseReadMediaMeta(section: AgenticSection): ReadMediaMeta | null {
	if (!section.toolResult) return null;

	const lines = section.toolResult.split(NEWLINE);

	let fileName = '';
	let path = '';
	let sizeBytes: number | undefined;
	let mimeType: string | undefined;

	for (const line of lines) {
		const trimmed = line.trim();

		if (trimmed.startsWith(PREFIX_FILE)) {
			path = trimmed.slice(PREFIX_FILE.length).trim();
			fileName = path.split(FILE_PATH_SEPARATOR_REGEX).pop() ?? path;
		} else if (trimmed.startsWith(PREFIX_SIZE) || trimmed.startsWith(LEGACY_PREFIX_SIZE)) {
			const sizeLine = trimmed.startsWith(LEGACY_PREFIX_SIZE)
				? trimmed.replace(LEGACY_PREFIX_SIZE, PREFIX_SIZE)
				: trimmed;
			const match = sizeLine.match(READ_MEDIA_SIZE_REGEX);

			if (match) sizeBytes = Number(match[1]);
		} else if (trimmed.startsWith(PREFIX_MIME) || trimmed.startsWith(LEGACY_PREFIX_MIME)) {
			const mimePrefix = trimmed.startsWith(LEGACY_PREFIX_MIME) ? LEGACY_PREFIX_MIME : PREFIX_MIME;
			mimeType = trimmed.slice(mimePrefix.length).trim();
		}
	}

	if (!path) return null;

	return { fileName, mimeType, path, sizeBytes };
}
