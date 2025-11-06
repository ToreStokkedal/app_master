import React from 'react';
import { Box } from '@mui/material';

/**
 * Highlights search terms within text by wrapping matches in a styled span.
 * 
 * @param text - The text to search within
 * @param searchTerm - The term to highlight (case-insensitive)
 * @returns React element with highlighted text
 */
export function highlightText(text: string, searchTerm: string): React.ReactNode {
  if (!searchTerm || searchTerm.trim() === '') {
    return text;
  }

  const parts = text.split(new RegExp(`(${escapeRegExp(searchTerm)})`, 'gi'));
  
  return (
    <span>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === searchTerm.toLowerCase();
        return isMatch ? (
          <Box
            key={index}
            component="mark"
            sx={{
              backgroundColor: 'warning.light',
              color: 'text.primary',
              fontWeight: 'bold',
              padding: '0 2px',
            }}
          >
            {part}
          </Box>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </span>
  );
}

/**
 * Escapes special regex characters in a string to safely use in RegExp constructor.
 */
function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
