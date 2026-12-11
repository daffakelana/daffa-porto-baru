import type { ProjectBlockType } from "./project";
type Status = "draft" | "published" | "archived";

interface Rows {
  collection_projects: {
    collection_id: string;
    created_at: string | null;
    id: string;
    project_id: string;
    sort_order: number;
  };
  collections: {
    created_at: string;
    description_en: string | null;
    description_id: string | null;
    hero_media_id: string | null;
    id: string;
    is_default: boolean;
    name: string;
    seo_description_en: string | null;
    seo_description_id: string | null;
    seo_title_en: string | null;
    seo_title_id: string | null;
    slug: string;
    sort_order: number;
    status: Status;
    updated_at: string;
  };
  media_assets: {
    alt_en: string | null;
    alt_id: string | null;
    created_at: string | null;
    filename: string;
    height: number | null;
    id: string;
    mime_type: string | null;
    public_url: string;
    size: number | null;
    storage_path: string;
    updated_at: string | null;
    width: number | null;
  };
  project_blocks: {
    caption_en: string | null;
    caption_id: string | null;
    content_en: string | null;
    content_id: string | null;
    created_at: string | null;
    embed_url: string | null;
    id: string;
    media_id: string | null;
    section_id: string;
    sort_order: number | null;
    type: ProjectBlockType;
    updated_at: string | null;
  };
  project_meta_badges: {
    created_at: string | null;
    icon: string | null;
    icon_color: string | null;
    id: string;
    label: string;
    meta_row_id: string;
    sort_order: number | null;
    updated_at: string | null;
  };
  project_meta_rows: {
    created_at: string | null;
    id: string;
    label_en: string;
    label_id: string;
    project_id: string;
    sort_order: number;
    updated_at: string | null;
    value_en: string | null;
    value_id: string | null;
  };
  project_sections: {
    created_at: string | null;
    id: string;
    project_id: string;
    sort_order: number | null;
    title_en: string;
    title_id: string;
    updated_at: string | null;
  };
  projects: {
    stack: string | null;
    ai_tools: string | null;
    website_url: string | null;
    case_study_in_progress: boolean;
    company: string | null;
    cover_media_id: string | null;
    created_at: string | null;
    description_en: string | null;
    description_id: string | null;
    featured: boolean | null;
    id: string;
    slug: string;
    sort_order: number;
    status: Status;
    thumbnail_media_id: string | null;
    title_en: string;
    title_id: string;
    type_en: string | null;
    type_id: string | null;
    updated_at: string | null;
    year: number | null;
  };
  site_settings: {
    coming_soon_description_en: string | null;
    coming_soon_description_id: string | null;
    coming_soon_title_en: string | null;
    coming_soon_title_id: string | null;
    created_at: string | null;
    default_collection_id: string | null;
    dribbble_url: string | null;
    email: string | null;
    github_url: string | null;
    id: string;
    linkedin_url: string | null;
    medium_url: string | null;
    not_found_description_en: string | null;
    not_found_description_id: string | null;
    not_found_title_en: string | null;
    not_found_title_id: string | null;
    resume_url: string | null;
    site_name: string | null;
    updated_at: string | null;
  };
}

interface RequiredInsertFields {
  collection_projects: "collection_id" | "project_id";
  collections: "name" | "slug";
  media_assets: "filename" | "public_url" | "storage_path";
  project_blocks: "section_id" | "type";
  project_meta_badges: "label" | "meta_row_id";
  project_meta_rows: "label_en" | "label_id" | "project_id";
  project_sections: "project_id" | "title_en" | "title_id";
  projects: "slug" | "title_en" | "title_id";
  site_settings: never;
}

export type Table = keyof Rows;
export type Tables<T extends Table> = Rows[T];
export type TablesInsert<T extends Table> = Partial<Rows[T]> & Pick<Rows[T], RequiredInsertFields[T] & keyof Rows[T]>;
export type TablesUpdate<T extends Table> = Partial<Rows[T]>;
