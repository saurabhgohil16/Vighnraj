/**
 * Media Naming Utility
 * Enforces the Vighnraj standard naming convention: YYYY_EventName_Sequence.jpg
 */

/**
 * Validates if a given filename matches the required convention.
 * @param filename The filename to test (e.g., "2023_MahaAarti_01.jpg")
 * @returns boolean indicating if the filename is valid
 */
export function validateMediaName(filename: string): boolean {
  // Regex explanation:
  // ^\d{4}       : 4 digit year
  // _            : Underscore separator
  // [A-Za-z0-9]+ : Event name (Alphanumeric only, no spaces)
  // _            : Underscore separator
  // \d{2,}       : Sequence number (At least 2 digits)
  // \.           : Literal dot
  // [a-zA-Z0-9]+ : File extension
  // $            : End of string
  const regex = /^\d{4}_[A-Za-z0-9]+_\d{2,}\.[a-zA-Z0-9]+$/;
  return regex.test(filename);
}

/**
 * Formats data into the strict Vighnraj naming convention.
 * @param year The 4-digit year (e.g., 2023)
 * @param eventName The name of the event (e.g., "Maha Aarti")
 * @param sequence The sequence number (e.g., 1)
 * @param extension The file extension (e.g., "jpg")
 * @returns A formatted string: "2023_MahaAarti_01.jpg"
 */
export function formatMediaName(year: string | number, eventName: string, sequence: number, extension: string): string {
  // Pad the sequence with leading zeros to ensure it's at least 2 digits (1 -> 01)
  const paddedSequence = sequence.toString().padStart(2, '0');
  
  // Sanitize the event name to remove spaces and special characters (e.g., "Maha Aarti!" -> "MahaAarti")
  const cleanEventName = eventName.replace(/[^A-Za-z0-9]/g, '');
  
  // Ensure extension has no leading dot
  const cleanExtension = extension.replace(/^\./, '');
  
  return `${year}_${cleanEventName}_${paddedSequence}.${cleanExtension}`;
}
