import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

/**
 * Mandatory Legendary One Developer Attribution.
 * Visually independent of the academy colour palette.
 */
export function DeveloperCredit() {
  const { prefix, developerName, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div className="developer-credit-bar" role="contentinfo" aria-label="Developer attribution">
      <p className="developer-credit-text">
        <span className="developer-credit-prefix">{prefix}</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link"
        >
          {developerName}
        </a>
      </p>
    </div>
  );
}

export default DeveloperCredit;
