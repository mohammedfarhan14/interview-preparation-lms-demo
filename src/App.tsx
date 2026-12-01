import { useEffect, useMemo, useState } from 'react'
import { NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  Activity, ArrowDownToLine, ArrowLeft, ArrowRight, Bell, BookOpen, Bookmark, Check,
  ChevronDown, ChevronRight, CircleHelp, Clock3, CloudUpload, Compass, FileText, GraduationCap,
  LayoutDashboard, Library, LogOut, Menu, MoreHorizontal, PlayCircle, Plus, Search, Settings,
  ShieldCheck, Sparkles, Star, Users, Video, X, ChartNoAxesCombined
} from 'lucide-react'
import { initialCourses } from './data'
import type { Course, DemoState, Lesson, Resource, Role } from './types'

const KEY = 'prepwise-demo-state-v1'
const SESSION = 'prepwise-demo-role-v1'
const blankState: DemoState = { courses: initialCourses, bookmarks: [], completed: [], recent: [] }
function loadState(): DemoState {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...blankState, ...JSON.parse(raw) } : blankState
  } catch { return blankState }
}
function uid() { return Math.random().toString(36).slice(2, 10) }
function IconBox({ children, tint = 'violet' }: { children: React.ReactNode; tint?: string }) { return <span className={`icon-box ${tint}`}>{children}</span> }
function App() {
  const [state, setState] = useState<DemoState>(loadState)
  const [role, setRole] = useState<Role>(() => { const saved=localStorage.getItem(SESSION); return saved==='tutor'||saved==='admin'||saved==='student'?saved:'student' })
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState<'course' | 'resource' | null>(null)
  const [editing, setEditing] = useState<Course | null>(null)
  const [resourceTarget, setResourceTarget] = useState<{ course: string; module: string; lesson: string } | null>(null)
  const navigate = useNavigate()

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  useEffect(() => { localStorage.setItem(SESSION, role) }, [role])
  function notify(message: string) { setToast(message); window.setTimeout(() => setToast(''), 2600) }
  function switchRole(next: Role) { setRole(next); navigate('/'); setSidebarOpen(false); notify(`Switched to ${next} demo`) }
  function saveCourse(course: Course) {
    setState(s => ({ ...s, courses: s.courses.some(c => c.id === course.id) ? s.courses.map(c => c.id === course.id ? course : c) : [...s.courses, course] }))
    setModal(null); setEditing(null); notify('Course saved')
  }
  function deleteCourse(id: string) { setState(s => ({ ...s, courses: s.courses.filter(c => c.id !== id) })); notify('Course deleted') }
  function togglePublish(course: Course) {
    setState(s => ({ ...s, courses: s.courses.map(c => c.id === course.id ? { ...c, status: c.status === 'Published' ? 'Draft' : 'Published' } : c) }))
    notify(course.status === 'Published' ? 'Course moved to drafts' : 'Course published')
  }
  function addResource(target: { course: string; module: string; lesson: string }, resource: Resource) {
    setState(s => ({ ...s, courses: s.courses.map(c => c.id !== target.course ? c : { ...c, modules: c.modules.map(m => m.id !== target.module ? m : { ...m, lessons: m.lessons.map(l => l.id !== target.lesson ? l : { ...l, resources: [...l.resources, resource] }) }) }) }))
    setModal(null); setResourceTarget(null); notify('Resource added to lesson')
  }
  function openResource(resource: Resource) {
    setState(s => ({ ...s, recent: [resource.id, ...s.recent.filter(x => x !== resource.id)].slice(0, 5) }))
  }
  function toggleBookmark(id: string) { setState(s => ({ ...s, bookmarks: s.bookmarks.includes(id) ? s.bookmarks.filter(x => x !== id) : [...s.bookmarks, id] })) }
  function toggleComplete(id: string) { setState(s => ({ ...s, completed: s.completed.includes(id) ? s.completed.filter(x => x !== id) : [...s.completed, id] })) }
  const allResources = useMemo(() => state.courses.flatMap(c => c.modules.flatMap(m => m.lessons.flatMap(l => l.resources))), [state.courses])
  const activeCourses = state.courses.filter(c => c.status === 'Published')
  const bookmarked = allResources.filter(r => state.bookmarks.includes(r.id))
  const completedLessons = state.completed
  const allLessons = state.courses.flatMap(c => c.modules.flatMap(m => m.lessons))
  const progress = allLessons.length ? Math.round(completedLessons.filter(id => allLessons.some(l => l.id === id)).length / allLessons.length * 100) : 0
  const context = { state, role, switchRole, notify, navigate, setState, query, setQuery, modal, setModal, editing, setEditing, saveCourse, deleteCourse, togglePublish, addResource, resourceTarget, setResourceTarget, openResource, toggleBookmark, toggleComplete, allResources, bookmarked, activeCourses, progress, completedLessons }
  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <div className="brand"><span className="brand-mark"><GraduationCap size={22}/></span><span>prepwise<span className="brand-dot">.</span><small>INTERVIEW ACADEMY</small></span><button className="icon-button mobile-close" onClick={() => setSidebarOpen(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav">
        <NavLink to="/" end><LayoutDashboard/>Overview</NavLink>
        {role === 'tutor' && <><NavLink to="/courses"><BookOpen/>My courses</NavLink><NavLink to="/resources"><Library/>Resources</NavLink><NavLink to="/students"><Users/>Students</NavLink></>}
        {role === 'student' && <><NavLink to="/courses"><Compass/>Explore courses</NavLink><NavLink to="/my-learning"><BookOpen/>My learning</NavLink><NavLink to="/bookmarks"><Bookmark/>Bookmarks</NavLink></>}
        {role === 'admin' && <><NavLink to="/courses"><BookOpen/>Courses & moderation</NavLink><NavLink to="/users"><Users/>User management</NavLink></>}
      </nav>
      <div className="sidebar-bottom"><div className="help-card"><span><CircleHelp size={17}/></span><b>Need a hand?</b><p>Explore the demo workspace and see how Prepwise supports every learning journey.</p><button onClick={() => context.notify('Demo guide: switch roles to explore each workflow.')}>View quick guide <ArrowRight size={14}/></button></div><div className="profile-mini"><div className="avatar">{role === 'tutor' ? 'AM' : role === 'admin' ? 'AD' : 'SK'}</div><div><b>{role === 'tutor' ? 'Aarav Mehta' : role === 'admin' ? 'Workspace Admin' : 'Samira Khan'}</b><small>{role.toUpperCase()} · DEMO</small></div><MoreHorizontal size={18}/></div></div>
    </aside>
    {sidebarOpen && <button className="scrim" aria-label="Close menu" onClick={() => setSidebarOpen(false)}/>}
    <main className="main-area">
      <header className="topbar"><button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)}><Menu/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{role === 'tutor' ? 'Tutor portal' : role === 'admin' ? 'Administration' : 'Student portal'}</b></div><div className="top-actions"><span className="demo-pill"><span/> DEMO MODE</span><button className="icon-button notification" onClick={() => notify('You’re all caught up!')}><Bell size={18}/><i/></button><div className="avatar top-avatar">{role === 'tutor' ? 'AM' : role === 'admin' ? 'AD' : 'SK'}</div><button className="role-switch" onClick={() => document.getElementById('role-menu')?.classList.toggle('show')}><span>{role[0].toUpperCase() + role.slice(1)}</span><ChevronDown size={15}/><div id="role-menu" className="role-menu">{(['student','tutor','admin'] as Role[]).map(r => <button key={r} onClick={e => { e.stopPropagation(); switchRole(r) }}>{r[0].toUpperCase()+r.slice(1)} view</button>)}</div></button></div></header>
      <section className="page-wrap"><Routes>
        <Route path="/" element={role === 'tutor' ? <TutorHome {...context}/> : role === 'admin' ? <AdminHome {...context}/> : <StudentHome {...context}/>}/>
        <Route path="/courses" element={<CoursesPage {...context}/>}/>
        <Route path="/my-learning" element={<MyLearning {...context}/>}/>
        <Route path="/bookmarks" element={<Bookmarks {...context}/>}/>
        <Route path="/resources" element={<ResourcesPage {...context}/>}/>
        <Route path="/students" element={<StudentsPage {...context}/>}/>
        <Route path="/users" element={<UsersPage {...context}/>}/>
        <Route path="/course/:id" element={<CourseDetail {...context}/>}/>
        <Route path="/lesson/:courseId/:lessonId" element={<LessonDetail {...context}/>}/>
        <Route path="*" element={<StudentHome {...context}/>}/>
      </Routes></section>
      <footer className="footer"><span>© 2026 Prepwise Learning</span><span>Built for confident careers <Sparkles size={13}/></span></footer>
    </main>
    {modal === 'course' && <CourseModal course={editing} onClose={() => { setModal(null); setEditing(null) }} onSave={saveCourse}/>}
    {modal === 'resource' && resourceTarget && <ResourceModal onClose={() => { setModal(null); setResourceTarget(null) }} onSave={r => addResource(resourceTarget, r)}/>}
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>
}

type Ctx = ReturnType<typeof useContextShape>
function useContextShape(props: any) { return props }

function PageHeading({ eyebrow, title, subtitle, action }: { eyebrow: string; title: string; subtitle: string; action?: React.ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>
}
function StatCard({ label, value, change, icon, tint }: { label: string; value: string; change: string; icon: React.ReactNode; tint: string }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><IconBox tint={tint}>{icon}</IconBox></div><strong>{value}</strong><small>{change}</small></div>
}
function CourseCard({ course, onOpen, onEdit, onPublish, onDelete, showStudents = false }: { course: Course; onOpen: () => void; onEdit?: () => void; onPublish?: () => void; onDelete?: () => void; showStudents?: boolean }) {
  return <article className="course-card"><div className={`course-art ${course.color}`}><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-label">{course.category}</div><div className="art-graphic">{course.category === 'Engineering' ? <ChartNoAxesCombined size={54}/> : course.category === 'Programming' ? <CodeGlyph/> : course.category === 'Data' ? <Activity size={54}/> : <Sparkles size={54}/>}</div><span className="art-duration"><Clock3 size={12}/>{course.duration}</span></div><div className="course-card-body"><div className="card-meta"><span>{course.level}</span><span><Star size={13} fill="currentColor"/> {course.rating}</span></div><h3>{course.title}</h3><p>{course.subtitle}</p><div className="card-bottom"><div className="tutor-small"><div className="avatar sm">{course.tutor.split(' ').map(x=>x[0]).join('')}</div><span>{course.tutor}</span></div><button className="icon-button" onClick={onOpen} aria-label="Open course"><ArrowRight size={17}/></button></div>{showStudents && <div className="student-count"><Users size={14}/>{course.students.toLocaleString()} learners <span className={course.status === 'Published' ? 'status-live' : 'status-draft'}>{course.status}</span></div>}{onEdit && <div className="course-manage"><button onClick={onEdit}>Edit</button><button onClick={onPublish}>{course.status === 'Published' ? 'Unpublish' : 'Publish'}</button><button className="danger-link" onClick={onDelete}>Delete</button></div>}</div></article>
}
function CodeGlyph() { return <span className="code-glyph">{'< />'}</span> }
function TutorHome({ ...c }: Ctx) {
  const [openCurriculum,setOpenCurriculum]=useState('')
  const [moduleName,setModuleName]=useState('')
  const [lessonName,setLessonName]=useState('')
  const [resourceTargetLocal,setResourceTargetLocal]=useState<{course:string;module:string;lesson:string}|null>(null)
  const courses = c.state.courses.filter((x: Course) => x.tutor === 'Aarav Mehta')
  const learners = courses.reduce((n: number, x: Course) => n + x.students, 0)
  return <><PageHeading eyebrow="TUTOR WORKSPACE" title="Good morning, Aarav 👋" subtitle="Here’s what’s happening in your learning workspace today." action={<button className="btn primary" onClick={() => { c.setEditing(null); c.setModal('course') }}><Plus size={17}/> Create course</button>}/><div className="welcome-banner tutor-banner"><div><span className="banner-kicker">YOUR TEACHING SPACE</span><h2>Turn knowledge into<br/> career momentum.</h2><p>Build structured learning experiences your students can return to.</p><button className="btn white" onClick={() => c.setModal('course')}>Create a new course <ArrowRight size={15}/></button></div><div className="banner-decoration"><div className="banner-circle circle-a"/><div className="banner-circle circle-b"/><GraduationCap size={104}/><span>LEARN<br/>GROW<br/>SUCCEED</span></div></div><div className="stats-grid"><StatCard label="Total learners" value={learners.toLocaleString()} change="+12.8% this month" icon={<Users/>} tint="violet"/><StatCard label="Published courses" value={courses.filter((x: Course)=>x.status==='Published').length.toString()} change="Ready for students" icon={<BookOpen/>} tint="blue"/><StatCard label="Learning resources" value={courses.reduce((n: number,x: Course)=>n+x.modules.reduce((a:number,m)=>a+m.lessons.reduce((b:number,l)=>b+l.resources.length,0),0),0).toString()} change="Across your courses" icon={<Library/>} tint="amber"/><StatCard label="Avg. course rating" value="4.9" change="From learner feedback" icon={<Star/>} tint="rose"/></div><div className="section-head"><div><div className="eyebrow">YOUR CONTENT</div><h2>Courses you manage</h2></div><NavLink to="/courses" className="text-link">View all <ArrowRight size={15}/></NavLink></div><div className="course-grid">{courses.slice(0,3).map((course: Course)=><CourseCard key={course.id} course={course} showStudents onOpen={()=>c.navigate('/course/'+course.id)} onEdit={()=>{c.setEditing(course);c.setModal('course')}} onPublish={()=>c.togglePublish(course)} onDelete={()=>c.deleteCourse(course.id)}/>)}</div><div className="management-panel"><div className="section-head"><div><div className="eyebrow">CURRICULUM BUILDER</div><h2>Modules, topics & resources</h2></div></div>{courses.map((course:Course)=><div className="curriculum-course" key={course.id}><div className="curriculum-title"><b>{course.title}</b><button className="btn small outline" onClick={()=>setOpenCurriculum(openCurriculum===course.id?'':course.id)}>{openCurriculum===course.id?'Close':'Manage curriculum'}</button></div>{openCurriculum===course.id&&<><div className="inline-builder"><input value={moduleName} onChange={e=>setModuleName(e.target.value)} placeholder="New module title"/><button className="btn small primary" onClick={()=>{if(!moduleName.trim())return;c.setState((s:DemoState)=>({...s,courses:s.courses.map(x=>x.id===course.id?{...x,modules:[...x.modules,{id:'mod-'+uid(),title:moduleName,lessons:[]}]}:x)}));setModuleName('');c.notify('Module added')}}><Plus size={13}/> Add module</button></div>{course.modules.map(m=><div className="curriculum-module" key={m.id}><b>{m.title}</b>{m.lessons.map(l=><div className="curriculum-lesson" key={l.id}><span>{l.title}</span><small>{l.resources.length} resources</small><button onClick={()=>setResourceTargetLocal({course:course.id,module:m.id,lesson:l.id})}>Add resource</button></div>)}</div>)}<div className="inline-builder"><input value={lessonName} onChange={e=>setLessonName(e.target.value)} placeholder="New topic / lesson (first module)"/><button className="btn small outline" onClick={()=>{const mod=course.modules[0];if(!lessonName.trim()||!mod)return;c.setState((s:DemoState)=>({...s,courses:s.courses.map(x=>x.id===course.id?{...x,modules:x.modules.map(m=>m.id===mod.id?{...m,lessons:[...m.lessons,{id:'lesson-'+uid(),title:lessonName,duration:'15 min',resources:[]}]}:m)}:x)}));setLessonName('');c.notify('Lesson added')}}><Plus size={13}/> Add lesson</button></div></>}</div>)}</div>{resourceTargetLocal&&<ResourceModal onClose={()=>setResourceTargetLocal(null)} onSave={r=>{c.addResource(resourceTargetLocal,r);setResourceTargetLocal(null)}}/>}</>
function StudentHome({ ...c }: Ctx) {
  const enrolled = c.activeCourses.slice(0,3)
  const completed = c.completedLessons.length
  return <><PageHeading eyebrow="YOUR LEARNING SPACE" title="Welcome back, Samira 👋" subtitle="A little progress every day adds up. Ready to keep going?"/><div className="student-hero"><div><span className="banner-kicker">YOUR NEXT BIG OPPORTUNITY STARTS HERE</span><h2>Make your next<br/> interview count.</h2><p>Stay curious, keep practicing and let your preparation speak for you.</p><button className="btn white" onClick={()=>c.navigate?.('/courses')}>Explore learning paths <ArrowRight size={15}/></button></div><div className="hero-illustration"><div className="hero-card card-float"><span>WEEKLY GOAL</span><b>4.5 hrs</b><small><span/> +18% this week</small></div><div className="hero-person"><GraduationCap size={74}/></div><div className="hero-sticker">YOU<br/>GOT<br/>THIS!</div></div></div><div className="stats-grid student-stats"><StatCard label="Overall progress" value={c.progress+'%'} change="Keep up the great work" icon={<Activity/>} tint="violet"/><StatCard label="Lessons completed" value={completed.toString()} change="Across your learning paths" icon={<Check/>} tint="blue"/><StatCard label="Available courses" value={c.activeCourses.length.toString()} change="Curated for your growth" icon={<BookOpen/>} tint="amber"/><StatCard label="Saved resources" value={c.bookmarked.length.toString()} change="Your personal library" icon={<Bookmark/>} tint="rose"/></div><div className="section-head"><div><div className="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Continue learning</h2></div><NavLink to="/my-learning" className="text-link">My learning <ArrowRight size={15}/></NavLink></div><div className="course-grid">{enrolled.map((course: Course)=><CourseCard key={course.id} course={course} onOpen={()=>c.navigate?.('/course/'+course.id)}/>)}</div></>
}
function AdminHome({ ...c }: Ctx) {
  const drafts=c.state.courses.filter((x:Course)=>x.status==='Draft')
  return <><PageHeading eyebrow="ADMINISTRATION" title="Workspace overview" subtitle="Monitor learning content, accounts and platform activity."/><div className="stats-grid"><StatCard label="Total users" value="2,486" change="Demo workspace" icon={<Users/>} tint="violet"/><StatCard label="Active courses" value={c.activeCourses.length.toString()} change="Visible to learners" icon={<BookOpen/>} tint="blue"/><StatCard label="Pending review" value={drafts.length.toString()} change="Draft courses" icon={<ShieldCheck/>} tint="amber"/><StatCard label="Learning activity" value="86.4%" change="Illustrative engagement" icon={<Activity/>} tint="rose"/></div><div className="section-head"><div><div className="eyebrow">CONTENT OVERSIGHT</div><h2>Course visibility</h2></div><NavLink className="text-link" to="/courses">Manage courses <ArrowRight size={15}/></NavLink></div><div className="table-card"><div className="table-head"><b>Courses</b><span>{c.state.courses.length} total</span></div>{c.state.courses.map((course:Course)=><div className="table-row" key={course.id}><div className="table-course-icon"><BookOpen size={17}/></div><div className="table-main"><b>{course.title}</b><small>{course.tutor} · {course.category}</small></div><span className={course.status==='Published'?'status-live':'status-draft'}>{course.status}</span><button className="btn small outline" onClick={()=>c.togglePublish(course)}>{course.status==='Published'?'Unpublish':'Publish'}</button></div>)}</div></>
}
function CoursesPage({ ...c }: Ctx) {
  const [filter,setFilter]=useState('All')
  const list=c.role==='student'?c.activeCourses:c.state.courses
  const filtered=list.filter((x:Course)=>(filter==='All'||x.category===filter)&&(`${x.title} ${x.category} ${x.tutor}`.toLowerCase().includes(c.query.toLowerCase())))
  return <><PageHeading eyebrow={c.role==='student'?'COURSE CATALOGUE':'COURSE MANAGEMENT'} title={c.role==='student'?'Explore courses':'Your courses'} subtitle={c.role==='student'?'Find the learning path that moves your career forward.':'Create, organize and publish your learning content.'} action={c.role==='tutor'?<button className="btn primary" onClick={()=>{c.setEditing(null);c.setModal('course')}}><Plus size={17}/> New course</button>:null}/><div className="toolbar"><div className="search-field"><Search size={17}/><input placeholder="Search courses, topics or tutors..." value={c.query} onChange={e=>c.setQuery(e.target.value)}/></div><div className="filter-pills">{['All','Engineering','Programming','Data','Career Skills'].map(x=><button className={filter===x?'active':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div></div><div className="course-grid">{filtered.map((course:Course)=><CourseCard key={course.id} course={course} showStudents={c.role!=='student'} onOpen={()=>c.navigate?.('/course/'+course.id)} onEdit={c.role==='tutor'?()=>{c.setEditing(course);c.setModal('course')}:undefined} onPublish={c.role==='tutor'?()=>c.togglePublish(course):undefined} onDelete={c.role==='tutor'?()=>c.deleteCourse(course.id):undefined}/>)}</div>{filtered.length===0&&<div className="empty-state"><Search size={28}/><h3>No courses found</h3><p>Try another search or category.</p></div>}</>
}
function CourseDetail({ ...c }: Ctx) {
  const {id}=useParams()
  const course=c.state.courses.find((x:Course)=>x.id===id)
  const [expanded,setExpanded]=useState<string[]>([])
  if(!course)return <div className="empty-state"><h3>Course not found</h3><button className="btn primary" onClick={()=>c.navigate('/courses')}>Browse courses</button></div>
  const total=course.modules.reduce((n,m)=>n+m.lessons.length,0)
  const done=course.modules.flatMap(m=>m.lessons).filter(l=>c.completedLessons.includes(l.id)).length
  return <><button className="back-link" onClick={()=>c.navigate('/courses')}><ArrowLeft size={15}/> Back to courses</button><div className={`detail-hero ${course.color}`}><span className="banner-kicker">{course.category.toUpperCase()} · {course.level.toUpperCase()}</span><h1>{course.title}</h1><p>{course.description}</p><div className="detail-meta"><span><Clock3 size={15}/>{course.duration}</span><span><Users size={15}/>{course.students.toLocaleString()} learners</span><span><Star size={14} fill="currentColor"/>{course.rating} rating</span></div></div><div className="detail-layout"><div><div className="section-head"><div><div className="eyebrow">COURSE CONTENT</div><h2>Learning curriculum</h2></div><span className="muted">{done}/{total} lessons complete</span></div><div className="progress-track"><span style={{width:(total?done/total*100:0)+'%'}}/></div>{course.modules.map((mod,i)=><div className="module-card" key={mod.id}><button className="module-heading module-toggle" onClick={()=>setExpanded(x=>x.includes(mod.id)?x.filter(y=>y!==mod.id):[...x,mod.id])}><span className="module-number">{String(i+1).padStart(2,'0')}</span><div><b>{mod.title}</b><small>{mod.lessons.length} lessons</small></div><ChevronDown size={17}/></button>{(expanded.includes(mod.id)||expanded.length===0)&&mod.lessons.map(lesson=><div className="lesson-row" key={lesson.id}><PlayCircle size={18}/><div><b>{lesson.title}</b><small>{lesson.duration} · {lesson.resources.length} resources</small></div>{c.completedLessons.includes(lesson.id)&&<span className="status-live">Completed</span>}<button className="btn small outline" onClick={()=>c.navigate('/lesson/'+course.id+'/'+lesson.id)}>Open lesson <ArrowRight size={13}/></button></div>)}</div>)}</div><aside className="course-aside"><div className="aside-panel"><div className="eyebrow">YOUR INSTRUCTOR</div><div className="instructor"><div className="avatar lg">{course.tutor.split(' ').map((x:string)=>x[0]).join('')}</div><div><b>{course.tutor}</b><small>Interview preparation mentor</small></div></div><p>Learn at your own pace with structured lessons and practical resources.</p><div className="progress-label"><span>Course progress</span><b>{total?Math.round(done/total*100):0}%</b></div><div className="progress-track"><span style={{width:(total?done/total*100:0)+'%'}}/></div><button className="btn primary full" onClick={()=>{const first=course.modules.flatMap(m=>m.lessons)[0];if(first)c.navigate('/lesson/'+course.id+'/'+first.id);else c.notify('The tutor has not added lessons yet.')}}>Start learning <ArrowRight size={15}/></button></div></aside></div></>
}
function LessonDetail({ ...c }: Ctx) {
  const {courseId,lessonId}=useParams()
  const course=c.state.courses.find((x:Course)=>x.id===courseId)
  const lesson=course?.modules.flatMap(m=>m.lessons).find(l=>l.id===lessonId)
  if(!course||!lesson)return <div className="empty-state"><h3>Lesson not found</h3></div>
  const done=c.completedLessons.includes(lesson.id)
  return <><button className="back-link" onClick={()=>c.navigate('/course/'+course.id)}><ArrowLeft size={15}/> {course.title}</button><div className="lesson-page"><div><div className="eyebrow">LESSON · {lesson.duration.toUpperCase()}</div><h1>{lesson.title}</h1><p className="muted">{course.title}</p><div className="lesson-player"><div className="play-placeholder"><PlayCircle size={58}/><b>Learning session</b><span>Demo lesson experience · resources are listed alongside</span></div></div><div className="lesson-actions"><button className={done?'btn success':'btn primary'} onClick={()=>c.toggleComplete(lesson.id)}><Check size={16}/> {done?'Completed':'Mark as complete'}</button><button className="btn outline" onClick={()=>c.navigate('/course/'+course.id)}>Back to curriculum <ArrowRight size={15}/></button></div></div><aside className="aside-panel"><div className="eyebrow">LESSON RESOURCES</div>{lesson.resources.map((r:Resource)=><div className="resource-row" key={r.id}><FileText size={19}/><div><b>{r.title}</b><small>{r.type} · {r.description}</small></div><button className="icon-button" onClick={()=>{c.openResource(r);if(r.url&&r.url!=='#')window.open(r.url,'_blank','noopener,noreferrer');else c.notify('Demo resource preview.')}} aria-label="Open resource"><ArrowRight size={16}/></button><button className="icon-button" onClick={()=>c.toggleBookmark(r.id)} aria-label="Bookmark resource"><Bookmark size={15}/></button></div>)}</aside></div></>
}
function MyLearning({ ...c }: Ctx) { return <><PageHeading eyebrow="YOUR LEARNING" title="My learning" subtitle="Your learning paths, all in one place."/><div className="course-grid">{c.activeCourses.map((course:Course)=><CourseCard key={course.id} course={course} onOpen={()=>c.navigate?.('/course/'+course.id)}/>)}</div></> }
function Bookmarks({ ...c }: Ctx) { return <><PageHeading eyebrow="YOUR LIBRARY" title="Saved resources" subtitle="The materials you bookmarked for later."/><div className="table-card">{c.bookmarked.map((r:Resource)=><div className="table-row" key={r.id}><FileText/><div className="table-main"><b>{r.title}</b><small>{r.type} · {r.description}</small></div><button className="icon-button" onClick={()=>c.toggleBookmark(r.id)}><Bookmark fill="currentColor"/></button></div>)}{!c.bookmarked.length&&<div className="empty-state"><Bookmark/><h3>No saved resources yet</h3><p>Bookmark a resource while studying to find it here.</p></div>}</div></> }
function ResourcesPage({ ...c }: Ctx) { return <><PageHeading eyebrow="CONTENT LIBRARY" title="Learning resources" subtitle="Resources attached to your teaching content."/><div className="table-card">{c.state.courses.flatMap((course:Course)=>course.modules.flatMap(m=>m.lessons.flatMap(l=>l.resources.map(r=><div className="table-row" key={r.id}><IconBox><FileText/></IconBox><div className="table-main"><b>{r.title}</b><small>{course.title} · {m.title} · {l.title}</small></div><span className="muted">{r.type}</span></div>))))}</div></> }
function StudentsPage({ ...c }: Ctx ) { return <><PageHeading eyebrow="LEARNER MANAGEMENT" title="Your students" subtitle="A snapshot of your learning community."/><div className="table-card">{['Samira Khan','Ishaan Rao','Maya Joseph','Rohan Shah','Ananya Das'].map((n,i)=><div className="table-row" key={n}><div className="avatar">{n.split(' ').map(x=>x[0]).join('')}</div><div className="table-main"><b>{n}</b><small>{['Data Structures & Algorithms','Java Interview Essentials','SQL & Database Design'][i%3]}</small></div><span className="status-live">Active</span><span className="muted">{['82%','64%','91%','48%','75%'][i]}</span></div>)}</div></> }
function UsersPage({ ...c }: Ctx ) { return <><PageHeading eyebrow="ADMINISTRATION" title="User management" subtitle="Review the people represented in this demo workspace."/><div className="table-card">{['Aarav Mehta · Tutor','Priya Sharma · Tutor','Samira Khan · Student','Ishaan Rao · Student','Maya Joseph · Student'].map((n,i)=><div className="table-row" key={n}><div className="avatar">{n.split(' ').slice(0,2).map(x=>x[0]).join('')}</div><div className="table-main"><b>{n.split(' · ')[0]}</b><small>{n.split(' · ')[1]} account</small></div><span className="status-live">Active</span><button className="btn small outline" onClick={()=>c.notify('Account controls are illustrative in this demo.')}>Manage</button></div>)}</div></> }
function CourseModal({ course, onClose, onSave }: { course: Course|null; onClose:()=>void; onSave:(c:Course)=>void }) {
  const [title,setTitle]=useState(course?.title||'');const [category,setCategory]=useState(course?.category||'Engineering');const [level,setLevel]=useState(course?.level||'Beginner');const [description,setDescription]=useState(course?.description||'');const [duration,setDuration]=useState(course?.duration||'4 weeks')
  function submit(e:React.FormEvent){e.preventDefault();onSave({id:course?.id||'course-'+uid(),title,subtitle:description.slice(0,58)||'A structured path to interview confidence.',category,level,description,duration,tutor:course?.tutor||'Aarav Mehta',color:course?.color||'violet',status:course?.status||'Draft',students:course?.students||0,rating:course?.rating||'New',modules:course?.modules||[{id:'module-'+uid(),title:'Getting started',lessons:[]}]})}
  return <div className="modal-backdrop" onMouseDown={onClose}><form className="modal" onSubmit={submit} onMouseDown={e=>e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">COURSE BUILDER</div><h2>{course?'Edit course':'Create a course'}</h2></div><button type="button" className="icon-button" onClick={onClose}><X/></button></div><label>Course title<input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Python Interview Mastery"/></label><div className="form-grid"><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}>{['Engineering','Programming','Data','Career Skills'].map(x=><option>{x}</option>)}</select></label><label>Level<select value={level} onChange={e=>setLevel(e.target.value)}>{['Beginner','Intermediate','Advanced','All levels'].map(x=><option>{x}</option>)}</select></label></div><label>Duration<input value={duration} onChange={e=>setDuration(e.target.value)} placeholder="4 weeks"/></label><label>Description<textarea required rows={4} value={description} onChange={e=>setDescription(e.target.value)} placeholder="What will students learn?"/></label><div className="modal-actions"><button type="button" className="btn outline" onClick={onClose}>Cancel</button><button className="btn primary" type="submit"><Check size={16}/> Save course</button></div></form></div>
}
function ResourceModal({ onClose,onSave }: { onClose:()=>void; onSave:(r:Resource)=>void }) {
  const [title,setTitle]=useState('');const [description,setDescription]=useState('');const [type,setType]=useState<Resource['type']>('PDF');const [url,setUrl]=useState('')
  function submit(e:React.FormEvent){e.preventDefault();onSave({id:'resource-'+uid(),title,description,type,url:url||'#'})}
  return <div className="modal-backdrop" onMouseDown={onClose}><form className="modal" onSubmit={submit} onMouseDown={e=>e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">RESOURCE LIBRARY</div><h2>Add learning resource</h2></div><button type="button" className="icon-button" onClick={onClose}><X/></button></div><label>Resource title<input required value={title} onChange={e=>setTitle(e.target.value)}/></label><label>Resource type<select value={type} onChange={e=>setType(e.target.value as Resource['type'])}>{['PDF','Video','Document','Presentation','Link'].map(x=><option>{x}</option>)}</select></label><label>Description<textarea rows={3} value={description} onChange={e=>setDescription(e.target.value)}/></label><label>Resource URL (demo)<input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://... or a sample path"/></label><p className="form-note"><CloudUpload size={15}/> File upload is represented in this demo. A production build will connect validated uploads to private object storage.</p><div className="modal-actions"><button type="button" className="btn outline" onClick={onClose}>Cancel</button><button className="btn primary" type="submit">Add resource <Plus size={15}/></button></div></form></div>
}

export default App
