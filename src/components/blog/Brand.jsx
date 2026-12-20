import React from 'react';
import { Leaf } from 'lucide-react';

export default function Brand({ dark = false }) {
  return (
    <a href="#/" className={`brand ${dark ? 'brand-light' : ''}`}>
      <span className="brand-mark"><Leaf size={16} strokeWidth={1.7} /></span>
      homeopathicheal<span className="brand-period">.com</span>
    </a>
  );
}
