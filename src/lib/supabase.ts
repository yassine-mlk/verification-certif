import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Certification = {
  id: string;
  cin: string;
  full_name: string;
  formation_name: string;
  issue_date: string;
  expiry_date: string | null;
  certification_number: string;
  status: 'active' | 'expired';
  created_at: string;
  pdf_url?: string | null;
  student_id?: string;
};

export type AdminUser = {
  id: string;
  email: string;
  created_at: string;
};

export type Student = {
  id: string;
  cin: string;
  username: string;
  created_at: string;
};

export type Course = {
  id: string;
  formation_slug: string;
  title: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
};

export type Lesson = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  content_type: 'pdf' | 'video' | 'link';
  content_url: string;
  published_at: string;
};
