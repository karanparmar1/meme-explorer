/**
 * Format dimension text for display
 */
export function formatDimension(width: number, height: number): string {
  return `${width.toString()} × ${height.toString()}`;
}
