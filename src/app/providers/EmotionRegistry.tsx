'use client';

import { useState, type PropsWithChildren } from 'react';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { useServerInsertedHTML } from 'next/navigation';

export const EmotionRegistry = ({ children }: PropsWithChildren) => {
  const [{ cache: emotionCache, flush: flushInsertedStyles }] = useState(() => {
    const cache = createCache({ key: 'pc' });
    cache.compat = true;

    const prevInsert = cache.insert;
    let inserted: string[] = [];

    cache.insert = (...args) => {
      const serialized = args[1];

      if (cache.inserted[serialized.name] === undefined) {
        inserted.push(serialized.name);
      }

      return prevInsert(...args);
    };

    const flush = () => {
      const prevInserted = inserted;
      inserted = [];
      return prevInserted;
    };

    return { cache, flush };
  });

  useServerInsertedHTML(() => {
    const names = flushInsertedStyles();

    if (names.length === 0) {
      return null;
    }

    let styles = '';

    for (const name of names) {
      const style = emotionCache.inserted[name];

      if (typeof style === 'string') {
        styles += style;
      }
    }

    return (
      <style
        key={emotionCache.key}
        data-emotion={`${emotionCache.key} ${names.join(' ')}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <CacheProvider value={emotionCache}>{children}</CacheProvider>;
};
