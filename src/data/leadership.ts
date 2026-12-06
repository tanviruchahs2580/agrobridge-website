export interface Leader {
  id: string;
  nameBn: string;
  nameEn: string;
  roleBn: string;
  roleEn: string;
  bioBn: string;
  bioEn: string;
  /** Optional portrait under /public, published only with written consent. */
  photo?: string;
}

/**
 * Leadership profiles (owner-supplied, consent required). Empty by design:
 * when entries are added, the Leadership section renders automatically on
 * the About and Investor Relations pages. Never add a person, title or
 * advisor without their written consent and verification.
 */
export const leadership: Leader[] = [];
