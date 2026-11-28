      const matcher = tag === '.card'
        ? new RegExp(`(<[a-z][a-z0-9:-]*(?=[\s/>])[^>]*?)(\s*/?>)`, 'gi')
        : new RegExp(`(<${tag}(?=[\s/>])[^>]*?)(\s*/?>)`, 'gi');
      updated = updated.replace(matcher, (match, before: string, close: string) => {
        const existingClass = before.match(/\bclassName?=(["'])(.*?)\1/i);
        if (tag === '.card') {
          const tagName = before.match(/^<([a-z][a-z0-9:-]*)/i)?.[1]?.toLowerCase();
          const hasCardClass = Boolean(existingClass && existingClass[2].split(/\s+/).includes('card'));
          if (!hasCardClass && tagName !== 'article') return match;
        }
        if (existingClass) {
          if (existingClass[2].split(/\s+/).includes(`webd-motion-${id}`)) return match;
          const nextClass = `${existingClass[2]} webd-motion-${id}`;
          return before.replace(existingClass[0], `className=${existingClass[1]}${nextClass}${existingClass[1]}`) + close;
        }
        return `${before} className="webd-motion-${id}"${close}`;
      });;;
    }
    next[filePath] = updated;
  }

  return next;
}
      const matcher = tag === '.card'
        ? new RegExp(String.raw`(<[a-z][a-z0-9:-]*(?=[\\s/>])[^>]*?)(\\s*/?>)`, 'gi')
        : new RegExp(String.raw`(<${tag}(?=[\\s/>])[^>]*?)(\\s*/?>)`, 'gi');
      updated = updated.replace(matcher, (match, before: string, close: string) => {
        const existingClass = before.match(/\bclassName?=(["'])(.*?)\1/i);
        if (tag === '.card') {
          const tagName = before.match(/^<([a-z][a-z0-9:-]*)/i)?.[1]?.toLowerCase();
          const hasCardClass = Boolean(existingClass && existingClass[2].split(/\s+/).includes('card'));
          if (!hasCardClass && tagName !== 'article') return match;
        }
        if (existingClass) {
          if (existingClass[2].split(/\s+/).includes(`webd-motion-${id}`)) return match;
          const nextClass = `${existingClass[2]} webd-motion-${id}`;
          return before.replace(existingClass[0], `className=${existingClass[1]}${nextClass}${existingClass[1]}`) + close;
        }
        return `${before} className="webd-motion-${id}"${close}`;
      });;;
    }
    next[filePath] = updated;
  }

  return next;
}
