export function extractApiErrorMessage(rawText, fallbackMessage = 'Request failed', status = null) {
  if (!rawText || !String(rawText).trim()) {
    if (status === 401) return 'Session expired. Please log in again.';
    if (status === 403) return 'You do not have permission for this action.';
    return fallbackMessage;
  }

  const text = String(rawText).trim();

  try {
    const parsed = JSON.parse(text);

    // Backend GlobalExceptionMiddleware shape: { StatusCodes, Messages }
    if (typeof parsed?.Messages === 'string' && parsed.Messages.trim()) {
      return parsed.Messages.trim();
    }

    // ValidationProblemDetails shape: { errors: { field: [msg1, msg2] } }
    if (parsed?.errors && typeof parsed.errors === 'object') {
      const messages = Object.values(parsed.errors)
        .flat()
        .filter(Boolean)
        .map((m) => String(m).trim())
        .filter(Boolean);
      if (messages.length > 0) return messages.join(' | ');
    }

    if (typeof parsed?.message === 'string' && parsed.message.trim()) {
      return parsed.message.trim();
    }

    if (typeof parsed?.title === 'string' && parsed.title.trim()) {
      return parsed.title.trim();
    }
  } catch {
    // Not JSON, use raw text as-is.
  }

  return text || fallbackMessage;
}

/** Parse ValidationProblemDetails { errors: { "FieldName": ["msg"] } } into fieldErrors. Maps PascalCase to camelCase. */
export function parseApiValidationErrors(rawText) {
  const fieldErrors = {};
  let globalMessage = '';
  if (!rawText || !String(rawText).trim()) return { fieldErrors, globalMessage };

  try {
    const parsed = JSON.parse(String(rawText).trim());
    if (parsed?.errors && typeof parsed.errors === 'object') {
      const pascalToCamel = (s) => s.charAt(0).toLowerCase() + s.slice(1);
      for (const [key, messages] of Object.entries(parsed.errors)) {
        const msg = Array.isArray(messages) ? messages[0] : messages;
        if (msg && String(msg).trim()) {
          const fieldKey = pascalToCamel(key);
          fieldErrors[fieldKey] = String(msg).trim();
        }
      }
      globalMessage = Object.values(fieldErrors).join(' | ');
    }
  } catch {
    // ignore
  }
  return { fieldErrors, globalMessage };
}
