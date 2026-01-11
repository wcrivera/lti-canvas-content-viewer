// ============================================================================
// CANVAS API TYPES - TAL CUAL CANVAS LOS RETORNA
// ============================================================================
// Estos tipos representan EXACTAMENTE la estructura que Canvas API retorna
// NO modificar - solo agregar campos nuevos si Canvas los agrega

/**
 * Canvas Course - Exactamente como Canvas lo retorna
 * @see https://canvas.instructure.com/doc/api/courses.html
 */
export interface ICanvasCourse {
  id: number;
  name: string;
  account_id: number;
  uuid: string;
  start_at: string | null;
  grading_standard_id: number | null;
  is_public: boolean;
  created_at: string;
  course_code: string;
  default_view: string;
  root_account_id: number;
  enrollment_term_id: number;
  license: string;
  grade_passback_setting: string | null;
  end_at: string | null;
  public_syllabus: boolean;
  public_syllabus_to_auth: boolean;
  storage_quota_mb: number;
  is_public_to_auth_users: boolean;
  homeroom_course: boolean;
  course_color: string | null;
  friendly_name: string | null;
  apply_assignment_group_weights: boolean;
  calendar: {
    ics: string;
  };
  time_zone: string;
  blueprint: boolean;
  template: boolean;
  enrollments: any[];
  hide_final_grades: boolean;
  workflow_state: 'unpublished' | 'available' | 'completed' | 'deleted';
  restrict_enrollments_to_course_dates: boolean;
}

/**
 * Canvas Module - Exactamente como Canvas lo retorna
 * @see https://canvas.instructure.com/doc/api/modules.html
 */
export interface ICanvasModule {
  id: number;
  workflow_state: 'active' | 'deleted';
  position: number;
  name: string;
  unlock_at: string | null;
  require_sequential_progress: boolean;
  prerequisite_module_ids: number[];
  items_count: number;
  items_url: string;
  items: ICanvasModuleItem[];
  state: 'locked' | 'unlocked' | 'started' | 'completed';
  completed_at: string | null;
  publish_final_grade: boolean;
  published: boolean;
}

/**
 * Canvas Module Item - Exactamente como Canvas lo retorna
 * @see https://canvas.instructure.com/doc/api/modules.html#ModuleItem
 */
export interface ICanvasModuleItem {
  id: number;
  module_id: number;
  position: number;
  title: string;
  indent: number; // ⭐ CRÍTICO para parseo
  type: 'File' | 'Page' | 'Discussion' | 'Assignment' | 'Quiz' | 'SubHeader' | 'ExternalUrl' | 'ExternalTool';
  content_id: number | null;
  html_url: string;
  url: string | null;
  page_url: string | null;
  external_url: string | null;
  new_tab: boolean;
  completion_requirement: {
    type: 'must_view' | 'must_contribute' | 'must_submit' | 'min_score';
    min_score: number | null;
    completed: boolean;
  } | null;
  content_details: {
    points_possible: number | null;
    due_at: string | null;
    unlock_at: string | null;
    lock_at: string | null;
    locked_for_user: boolean;
    lock_explanation: string | null;
    lock_info: {
      asset_string: string;
      unlock_at: string | null;
      lock_at: string | null;
      context_module: any;
    } | null;
  } | null;
  published: boolean;
}

/**
 * Canvas Page - Exactamente como Canvas lo retorna
 * @see https://canvas.instructure.com/doc/api/pages.html
 */
export interface ICanvasPage {
  page_id: number;
  url: string;
  title: string;
  created_at: string;
  updated_at: string;
  hide_from_students: boolean;
  editing_roles: string;
  last_edited_by: {
    id: number;
    display_name: string;
    avatar_image_url: string;
    html_url: string;
  };
  body: string; // HTML content
  published: boolean;
  front_page: boolean;
  locked_for_user: boolean;
  lock_info: any | null;
  lock_explanation: string | null;
}

/**
 * Canvas Quiz - Exactamente como Canvas lo retorna
 * @see https://canvas.instructure.com/doc/api/quizzes.html
 */
export interface ICanvasQuiz {
  id: number;
  title: string;
  html_url: string;
  mobile_url: string;
  preview_url: string;
  description: string;
  quiz_type: 'practice_quiz' | 'assignment' | 'graded_survey' | 'survey';
  assignment_group_id: number | null;
  time_limit: number | null;
  shuffle_answers: boolean;
  hide_results: string | null;
  show_correct_answers: boolean;
  show_correct_answers_last_attempt: boolean;
  show_correct_answers_at: string | null;
  hide_correct_answers_at: string | null;
  one_time_results: boolean;
  scoring_policy: 'keep_highest' | 'keep_latest';
  allowed_attempts: number;
  one_question_at_a_time: boolean;
  question_count: number;
  points_possible: number;
  cant_go_back: boolean;
  access_code: string | null;
  ip_filter: string | null;
  due_at: string | null;
  lock_at: string | null;
  unlock_at: string | null;
  published: boolean;
  unpublishable: boolean;
  locked_for_user: boolean;
  lock_info: any | null;
  lock_explanation: string | null;
  speedgrader_url: string;
  quiz_extensions_url: string;
  permissions: {
    read_statistics: boolean;
    manage: boolean;
    read: boolean;
    update: boolean;
    create: boolean;
    submit: boolean;
    preview: boolean;
    delete: boolean;
    grade: boolean;
    review_grades: boolean;
    view_answer_audits: boolean;
  };
  all_dates: any[];
  version_number: number;
  question_types: string[];
}

/**
 * Canvas Assignment - Exactamente como Canvas lo retorna
 * @see https://canvas.instructure.com/doc/api/assignments.html
 */
export interface ICanvasAssignment {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  due_at: string | null;
  lock_at: string | null;
  unlock_at: string | null;
  has_overrides: boolean;
  course_id: number;
  html_url: string;
  submissions_download_url: string;
  assignment_group_id: number;
  due_date_required: boolean;
  allowed_extensions: string[];
  max_name_length: number;
  turnitin_enabled: boolean;
  vericite_enabled: boolean;
  turnitin_settings: any;
  grade_group_students_individually: boolean;
  external_tool_tag_attributes: any | null;
  peer_reviews: boolean;
  automatic_peer_reviews: boolean;
  peer_review_count: number;
  peer_reviews_assign_at: string | null;
  intra_group_peer_reviews: boolean;
  group_category_id: number | null;
  needs_grading_count: number;
  needs_grading_count_by_section: any[];
  position: number;
  post_to_sis: boolean;
  integration_id: string | null;
  integration_data: any;
  points_possible: number;
  submission_types: string[];
  has_submitted_submissions: boolean;
  grading_type: string;
  grading_standard_id: number | null;
  published: boolean;
  unpublishable: boolean;
  only_visible_to_overrides: boolean;
  locked_for_user: boolean;
  lock_info: any | null;
  lock_explanation: string | null;
  quiz_id: number | null;
  anonymous_submissions: boolean;
  discussion_topic: any | null;
  freeze_on_copy: boolean;
  frozen: boolean;
  frozen_attributes: string[];
  submission: any | null;
  use_rubric_for_grading: boolean;
  rubric_settings: any | null;
  rubric: any[] | null;
  assignment_visibility: number[];
  overrides: any[];
  omit_from_final_grade: boolean;
  moderated_grading: boolean;
  grader_count: number | null;
  final_grader_id: number | null;
  grader_comments_visible_to_graders: boolean;
  graders_anonymous_to_graders: boolean;
  grader_names_visible_to_final_grader: boolean;
  anonymous_grading: boolean;
  allowed_attempts: number;
  post_manually: boolean;
  score_statistics: any | null;
  can_submit: boolean;
}
