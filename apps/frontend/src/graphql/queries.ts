// ============================================================================
// GRAPHQL QUERIES
// ============================================================================

import { gql } from '@apollo/client';

export const GET_COURSE = gql`
  query GetCourse($courseId: Int!) {
    course(courseId: $courseId) {
      id
      name
      course_code
      workflow_state
      modules {
        id
        name
        position
      }
      last_sync_at
    }
  }
`;

export const GET_MODULE = gql`
  query GetModule($moduleId: Int!) {
    module(moduleId: $moduleId) {
      id
      name
      position
      parsed_structure {
        clases {
          title
          category
          canvas_item {
            id
            title
            html_url
          }
          resources {
            diapositivas {
              id
              title
              html_url
              page_url
            }
            videos {
              id
              title
              external_url
            }
            quizzes {
              id
              title
              html_url
            }
          }
        }
        ayudantias {
          title
          category
          canvas_item {
            id
            title
            html_url
          }
          resources {
            diapositivas {
              id
              title
              html_url
              page_url
            }
            videos {
              id
              title
              external_url
            }
            quizzes {
              id
              title
              html_url
            }
          }
        }
        ejercicios {
          title
          category
          canvas_item {
            id
            title
            html_url
          }
          resources {
            quizzes {
              id
              title
              html_url
            }
          }
        }
      }
    }
  }
`;

export const SYNC_COURSE = gql`
  mutation SyncCourse($courseId: Int!, $forceRefresh: Boolean, $includeContent: Boolean) {
    syncCourse(courseId: $courseId, forceRefresh: $forceRefresh, includeContent: $includeContent) {
      course_id
      modules_synced
      items_synced
      content_cached
      duration_ms
      errors
      last_sync_at
    }
  }
`;
