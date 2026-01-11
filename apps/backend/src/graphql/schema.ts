// ============================================================================
// GRAPHQL SCHEMA
// ============================================================================

export const typeDefs = `#graphql
  type Query {
    course(courseId: Int!): Course
    module(moduleId: Int!): Module
    syncCourse(courseId: Int!, forceRefresh: Boolean, includeContent: Boolean): SyncStats!
  }

  type Course {
    id: Int!
    name: String!
    course_code: String!
    workflow_state: String!
    canvas_data: CanvasData!
    modules: [Module!]!
    last_sync_at: String
  }

  type Module {
    id: Int!
    name: String!
    position: Int!
    canvas_data: CanvasData!
    parsed_structure: ParsedStructure!
  }

  type ParsedStructure {
    clases: [ClassGroup!]!
    ayudantias: [ClassGroup!]!
    ejercicios: [ClassGroup!]!
  }

  type ClassGroup {
    canvas_item: ModuleItem!
    title: String!
    category: String!
    resources: Resources!
  }

  type Resources {
    diapositivas: [ModuleItem!]!
    videos: [ModuleItem!]!
    quizzes: [ModuleItem!]!
  }

  type ModuleItem {
    id: Int!
    title: String!
    type: String!
    indent: Int!
    position: Int!
    html_url: String!
    page_url: String
    external_url: String
    published: Boolean!
  }

  type CanvasData {
    raw: String!
  }

  type SyncStats {
    course_id: Int!
    modules_synced: Int!
    items_synced: Int!
    content_cached: Int!
    duration_ms: Int!
    errors: [String!]!
    last_sync_at: String!
  }
`;
