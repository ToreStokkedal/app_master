/**
 * Date and time formatting utilities
 * Converts UTC timestamps to local timezone with consistent formatting
 */

/**
 * Format a date/timestamp to local timezone with format "MMM D, YYYY, h:mm A"
 * 
 * @param dateInput - ISO 8601 UTC string, Date object, or timestamp number
 * @returns Formatted date string in user's local timezone (e.g., "Nov 5, 2025, 3:45 PM")
 * @throws Error if dateInput is invalid
 * 
 * @example
 * formatTimestamp("2025-11-05T14:30:00Z") // "Nov 5, 2025, 2:30 PM" (if in UTC-2)
 * formatTimestamp(new Date()) // "Nov 5, 2025, 3:45 PM"
 * formatTimestamp(1699200000000) // "Nov 5, 2023, 6:40 PM"
 */
export function formatTimestamp(dateInput: string | Date | number | null | undefined): string {
  // Handle null or undefined
  if (dateInput == null) {
    return 'N/A';
  }

  let date: Date;

  // Convert input to Date object
  if (typeof dateInput === 'string') {
    date = new Date(dateInput);
  } else if (typeof dateInput === 'number') {
    date = new Date(dateInput);
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    throw new Error('Invalid date input type');
  }

  // Validate date
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date value');
  }

  // Format to local timezone with specified pattern "MMM D, YYYY, h:mm A"
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short', // "Nov"
    day: 'numeric',  // "5"
    hour: 'numeric', // "3"
    minute: '2-digit', // "45"
    hour12: true     // "PM"
  };

  const formatter = new Intl.DateTimeFormat('en-US', options);
  return formatter.format(date);
}

/**
 * Format only the date portion (without time) to local timezone
 * 
 * @param dateInput - ISO 8601 UTC string, Date object, or timestamp number
 * @returns Formatted date string (e.g., "Nov 5, 2025")
 * 
 * @example
 * formatDate("2025-11-05T14:30:00Z") // "Nov 5, 2025"
 */
export function formatDate(dateInput: string | Date | number | null | undefined): string {
  if (dateInput == null) {
    return 'N/A';
  }

  let date: Date;

  if (typeof dateInput === 'string') {
    date = new Date(dateInput);
  } else if (typeof dateInput === 'number') {
    date = new Date(dateInput);
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    throw new Error('Invalid date input type');
  }

  if (isNaN(date.getTime())) {
    throw new Error('Invalid date value');
  }

  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  };

  const formatter = new Intl.DateTimeFormat('en-US', options);
  return formatter.format(date);
}

/**
 * Get relative time description (e.g., "2 hours ago", "just now")
 * 
 * @param dateInput - ISO 8601 UTC string, Date object, or timestamp number
 * @returns Relative time string
 * 
 * @example
 * formatRelativeTime(new Date(Date.now() - 3600000)) // "1 hour ago"
 * formatRelativeTime(new Date(Date.now() - 60000)) // "1 minute ago"
 */
export function formatRelativeTime(dateInput: string | Date | number | null | undefined): string {
  if (dateInput == null) {
    return 'N/A';
  }

  let date: Date;

  if (typeof dateInput === 'string') {
    date = new Date(dateInput);
  } else if (typeof dateInput === 'number') {
    date = new Date(dateInput);
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    throw new Error('Invalid date input type');
  }

  if (isNaN(date.getTime())) {
    throw new Error('Invalid date value');
  }

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) {
    return 'just now';
  } else if (diffMinutes < 60) {
    return `${diffMinutes} minute${diffMinutes !== 1 ? 's' : ''} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  } else if (diffDays < 7) {
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  } else {
    // For older dates, return formatted date
    return formatDate(date);
  }
}

/**
 * Check if a date is in the past
 * 
 * @param dateInput - ISO 8601 UTC string, Date object, or timestamp number
 * @returns true if date is in the past, false otherwise
 */
export function isPast(dateInput: string | Date | number | null | undefined): boolean {
  if (dateInput == null) {
    return false;
  }

  let date: Date;

  if (typeof dateInput === 'string') {
    date = new Date(dateInput);
  } else if (typeof dateInput === 'number') {
    date = new Date(dateInput);
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    return false;
  }

  if (isNaN(date.getTime())) {
    return false;
  }

  return date.getTime() < Date.now();
}

/**
 * Parse ISO 8601 UTC timestamp string to Date object
 * Useful for converting backend timestamp strings to Date objects for React state
 * 
 * @param isoString - ISO 8601 UTC timestamp string (e.g., "2025-11-05T14:30:00Z")
 * @returns Date object or null if invalid
 */
export function parseTimestamp(isoString: string | null | undefined): Date | null {
  if (!isoString) {
    return null;
  }

  const date = new Date(isoString);
  return isNaN(date.getTime()) ? null : date;
}
