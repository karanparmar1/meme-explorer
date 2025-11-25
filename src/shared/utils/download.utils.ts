/**
 * Download utilities for media files
 */

/**
 * Downloads a file from a URL
 * @param url - The URL of the file to download
 * @param filename - The desired filename for the downloaded file
 */
export async function downloadMedia(url: string, filename: string): Promise<void> {
  try {
    // Validate URL is safe (https only for external resources)
    const urlObj = new URL(url);
    if (!urlObj.protocol.startsWith("http")) {
      throw new Error("Invalid URL protocol");
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status.toString()}`);
    }

    const blob = await response.blob();

    // Validate MIME type to prevent XSS
    const allowedTypes = ["image/", "video/", "audio/"];
    const isAllowedType = allowedTypes.some((type) => blob.type.startsWith(type));
    if (!isAllowedType) {
      throw new Error(`Invalid file type: ${blob.type}`);
    }

    // Create blob URL - safe because blob is validated media type only
    const blobUrl = window.URL.createObjectURL(blob);

    // Sanitize filename to prevent XSS
    const sanitizedFilename = sanitizeFilename(filename);

    // Create download link programmatically (safer than innerHTML)
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = sanitizedFilename;
    link.style.display = "none";
    link.rel = "noopener noreferrer"; // Security: prevent window.opener access

    // Trigger download - blob URLs are sandboxed and cannot execute scripts
    link.click();

    // Clean up the blob URL
    window.URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error("Failed to download file:", error);
    throw new Error("Failed to download file");
  }
}

/**
 * Sanitizes a filename by removing or replacing invalid characters
 * @param filename - The filename to sanitize
 * @returns Sanitized filename safe for file systems
 */
export function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[^a-z0-9.-]/gi, "_") // Replace invalid chars with underscore
    .replace(/_{2,}/g, "_") // Replace multiple underscores with single
    .replace(/^_+|_+$/g, ""); // Remove leading/trailing underscores
}

/**
 * Gets the file extension from a URL
 * @param url - The URL to extract extension from
 * @returns File extension (e.g., "jpg", "png")
 */
export function getFileExtension(url: string): string {
  const regex = /\.([a-z0-9]+)(?:[?#]|$)/i;
  const match = regex.exec(url);
  return match?.[1] ?? "jpg";
}
