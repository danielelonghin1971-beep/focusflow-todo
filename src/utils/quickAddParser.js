import { INBOX_THEME, INBOX_THEME_ID } from '../constants/themes';

const EFFORT_TOKEN_REGEX = /(?:^|\s)(!2min|!2m|!15min|!15m|!deep)(?=\s|$)/gi;
const THEME_TOKEN_REGEX = /(?:^|\s)#([\p{L}\p{N}_-]+)(?=\s|$)/giu;

function normalizeTag(value) {
  return value.trim().toLowerCase().replace(/[-_]+/g, ' ');
}

export function parseQuickAddInput(rawText, themes) {
  let detectedEffort = null;
  let matchedTheme = null;
  let unmatchedThemeRaw = null;
  let unmatchedThemeToken = null;

  // Detect effort token (last valid token wins if multiple)
  const effortMatches = [...rawText.matchAll(EFFORT_TOKEN_REGEX)];
  if (effortMatches.length > 0) {
    const lastToken = effortMatches[effortMatches.length - 1][1].toLowerCase();
    if (lastToken === '!2m' || lastToken === '!2min') detectedEffort = '2min';
    else if (lastToken === '!15m' || lastToken === '!15min') detectedEffort = '15min';
    else if (lastToken === '!deep') detectedEffort = 'deep';
  }

  // Detect theme tag (#NomeTema)
  const themeMatches = [...rawText.matchAll(THEME_TOKEN_REGEX)];
  if (themeMatches.length > 0) {
    const lastMatch = themeMatches[themeMatches.length - 1];
    const tagValue = lastMatch[1];
    const normalizedInput = normalizeTag(tagValue);

    if (normalizedInput === 'inbox' || normalizedInput === 'generale') {
      matchedTheme = INBOX_THEME;
    } else {
      const found = themes.find(
        (t) =>
          normalizeTag(t.name) === normalizedInput ||
          t.name.toLowerCase().replace(/\s+/g, '') === tagValue.toLowerCase()
      );
      if (found) {
        matchedTheme = found;
      } else {
        unmatchedThemeRaw = tagValue;
        unmatchedThemeToken = `#${tagValue}`;
      }
    }
  }

  // Build clean title by stripping recognized effort tokens and matched theme tokens
  let cleanTitle = rawText.replace(EFFORT_TOKEN_REGEX, ' ');
  if (matchedTheme) {
    cleanTitle = cleanTitle.replace(THEME_TOKEN_REGEX, ' ');
  }
  cleanTitle = cleanTitle.replace(/\s+/g, ' ').trim();

  return {
    cleanTitle,
    detectedEffort,
    matchedTheme,
    unmatchedThemeRaw,
    unmatchedThemeToken,
    hasInboxTag: matchedTheme?.id === INBOX_THEME_ID,
  };
}

export function stripThemeToken(rawText, token) {
  if (!token) return rawText;
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return rawText
    .replace(new RegExp(`(?:^|\\s)${escaped}(?=\\s|$)`, 'gi'), ' ')
    .replace(/\s+/g, ' ')
    .trimStart();
}
