export type Role = 'tutor' | 'student' | 'admin'
export type ResourceType = 'PDF' | 'Video' | 'Document' | 'Presentation' | 'Link'
export type Resource = { id: string; title: string; description: string; type: ResourceType; url: string; duration?: string }
export type Lesson = { id: string; title: string; duration: string; resources: Resource[] }
export type Module = { id: string; title: string; lessons: Lesson[] }
export type Course = {
  id: string; title: string; subtitle: string; category: string; level: string; duration: string
  tutor: string; color: string; status: 'Published' | 'Draft'; students: number; rating: string
  description: string; modules: Module[]
}
export type DemoState = { courses: Course[]; bookmarks: string[]; completed: string[]; recent: string[] }
