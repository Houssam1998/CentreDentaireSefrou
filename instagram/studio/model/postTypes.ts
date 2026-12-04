/**
 * Types de publication proposés par la « Nouvelle publication guidée » :
 * les 24 modèles de templates/index.js, rangés par catégorie avec une phrase d'aide.
 */
import { templates } from '../../templates/index.js';
import type { TemplateSize } from './types';

export interface TemplateField {
  k: string;
  label: string;
  type: 'text' | 'textarea' | 'ar' | 'select' | 'photo';
  options?: Record<string, string>;
}
export interface TemplateDef {
  label: string;
  size: TemplateSize;
  fields: TemplateField[];
  defaults: Record<string, string>;
  /** Pages créées ensemble (ex. recto et verso d'un guide) : champs propres à chaque page. */
  pages?: Record<string, string>[];
}

export const TEMPLATES = templates as unknown as Record<string, TemplateDef>;

export { CATEGORIES, type PostType, type PostCategory } from './postCategories';
import { CATEGORIES } from './postCategories';

export const typeOf = (template: string) => CATEGORIES.flatMap((c) => c.types).find((t) => t.template === template);
