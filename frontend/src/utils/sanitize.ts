/**
 * Basic input sanitization utilities for preventing XSS attacks.
 * 
 * Note: This is a basic implementation for PoC/demo purposes.
 * For production, use a library like DOMPurify or implement server-side sanitization.
 */

/**
 * Sanitizes a string by escaping HTML special characters.
 * Prevents basic XSS attacks by converting special characters to HTML entities.
 * 
 * @param input - The string to sanitize
 * @returns Sanitized string with HTML characters escaped
 */
export function sanitizeHtml(input: string): string {
  if (!input) return '';
  
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Sanitizes user input for text fields.
 * Removes potentially dangerous characters while preserving useful text.
 * 
 * @param input - The string to sanitize
 * @returns Sanitized string
 */
export function sanitizeInput(input: string): string {
  if (!input) return '';
  
  // Remove script tags and their content
  let sanitized = input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  
  // Remove event handlers (onclick, onerror, etc.)
  sanitized = sanitized.replace(/on\w+\s*=\s*["'][^"']*["']/gi, '');
  
  // Remove javascript: protocol
  sanitized = sanitized.replace(/javascript:/gi, '');
  
  // Remove data: protocol
  sanitized = sanitized.replace(/data:/gi, '');
  
  // Trim whitespace
  sanitized = sanitized.trim();
  
  return sanitized;
}

/**
 * Sanitizes a number input.
 * Ensures the value is a valid number.
 * 
 * @param input - The value to sanitize
 * @param defaultValue - Default value if input is invalid (default: 0)
 * @returns Sanitized number
 */
export function sanitizeNumber(input: string | number, defaultValue: number = 0): number {
  if (typeof input === 'number' && !isNaN(input)) {
    return input;
  }
  
  const parsed = parseFloat(String(input));
  return isNaN(parsed) ? defaultValue : parsed;
}

/**
 * Sanitizes an integer input.
 * Ensures the value is a valid integer.
 * 
 * @param input - The value to sanitize
 * @param defaultValue - Default value if input is invalid (default: 0)
 * @returns Sanitized integer
 */
export function sanitizeInteger(input: string | number, defaultValue: number = 0): number {
  if (typeof input === 'number' && Number.isInteger(input)) {
    return input;
  }
  
  const parsed = parseInt(String(input), 10);
  return isNaN(parsed) ? defaultValue : parsed;
}

/**
 * Sanitizes a currency value.
 * Ensures the value is a valid number with at most 2 decimal places.
 * 
 * @param input - The value to sanitize
 * @param defaultValue - Default value if input is invalid (default: 0)
 * @returns Sanitized currency value with 2 decimal places
 */
export function sanitizeCurrency(input: string | number, defaultValue: number = 0): number {
  const num = sanitizeNumber(input, defaultValue);
  return Math.round(num * 100) / 100; // Round to 2 decimal places
}

/**
 * Validates and sanitizes an enum value.
 * Ensures the value is one of the allowed enum values.
 * 
 * @param input - The value to validate
 * @param allowedValues - Array of allowed enum values
 * @param defaultValue - Default value if input is not in allowed values
 * @returns Validated enum value or default
 */
export function sanitizeEnum<T extends string>(
  input: string | T,
  allowedValues: readonly T[],
  defaultValue: T
): T {
  if (allowedValues.includes(input as T)) {
    return input as T;
  }
  return defaultValue;
}

/**
 * Sanitizes an object by applying sanitization to all string properties.
 * Recursively sanitizes nested objects.
 * 
 * @param obj - The object to sanitize
 * @returns Sanitized object
 */
export function sanitizeObject<T extends Record<string, any>>(obj: T): T {
  const sanitized: any = {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      
      if (typeof value === 'string') {
        sanitized[key] = sanitizeInput(value);
      } else if (typeof value === 'number') {
        sanitized[key] = value;
      } else if (typeof value === 'boolean') {
        sanitized[key] = value;
      } else if (value === null || value === undefined) {
        sanitized[key] = value;
      } else if (Array.isArray(value)) {
        sanitized[key] = value.map((item: any) =>
          typeof item === 'object' && item !== null ? sanitizeObject(item) : sanitizeInput(String(item))
        );
      } else if (typeof value === 'object') {
        sanitized[key] = sanitizeObject(value);
      } else {
        sanitized[key] = value;
      }
    }
  }
  
  return sanitized as T;
}

/**
 * Validates that a string doesn't contain SQL injection patterns.
 * Basic check for common SQL injection attempts.
 * 
 * @param input - The string to validate
 * @returns True if input appears safe, false otherwise
 */
export function isSafeSqlInput(input: string): boolean {
  if (!input) return true;
  
  // Common SQL injection patterns
  const sqlPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE)\b)/gi,
    /(--|;|\/\*|\*\/|xp_|sp_)/gi,
    /(\bUNION\b.*\bSELECT\b)/gi,
  ];
  
  return !sqlPatterns.some(pattern => pattern.test(input));
}

/**
 * Validates URL input to prevent malicious URLs.
 * Ensures URL uses safe protocols.
 * 
 * @param input - The URL to validate
 * @returns True if URL appears safe, false otherwise
 */
export function isSafeUrl(input: string): boolean {
  if (!input) return true;
  
  try {
    const url = new URL(input);
    const safeProtocols = ['http:', 'https:', 'mailto:'];
    return safeProtocols.includes(url.protocol);
  } catch {
    // If URL parsing fails, check for javascript: and data: protocols
    const lowerInput = input.toLowerCase();
    return !lowerInput.startsWith('javascript:') && !lowerInput.startsWith('data:');
  }
}
