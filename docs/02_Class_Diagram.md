# Class Diagram - AlaaOtay Portfolio

## 🎯 Purpose
This diagram represents the structural architecture of the portfolio application, showing TypeScript interfaces, Vue components, composables, and their relationships.

---

## 📊 Class Diagram (PlantUML)

```plantuml
@startuml
skinparam classAttributeIconSize 0
skinparam linetype ortho

package "Core Application" {
  class App {
    - showScrollTop: ref<boolean>
    + handleScroll(): void
    + scrollToTop(): void
    + onMounted(): void
    + onUnmounted(): void
  }
  
  class Router {
    - history: WebHistory
    - routes: RouteRecordRaw[]
    + scrollBehavior(to, from, savedPosition)
  }
  
  class I18n {
    - locale: ref<string>
    - messages: Messages
    + createI18n(options): I18n
  }
}

package "Type Definitions" <<Rectangle>> {
  interface Hero {
    + title: string
    + subtitle: string
    + name: string
    + url: string
    + contact_button: string
    + profiles: Profiles
    + home: string
  }
  
  interface Profiles {
    + linkedin: string
    + github: string
    + whatsapp: string
  }
  
  interface Experience {
    + title: string
    + description: string
    + download_button: string
    + present: string
    + month: string
    + year: string
    + list: JobEntry[]
  }
  
  interface JobEntry {
    + company: string
    + position: string
    + url: string
    + startDate: string
    + endDate: string
    + highlights: string[]
    + description: string
  }
  
  interface Projects {
    + title: string
    + source: string
    + website: string
    + main: ProjectEntry[]
    + other: ProjectEntry[]
  }
  
  interface ProjectEntry {
    + name: string
    + techstack: string[]
    + image?: string
    + description: string
    + src: string
    + url?: string
    + linkedin?: string
  }
  
  interface About {
    + title: string
    + summary: string
    + education: Education
    + achievements: Achievements
    + languages: Languages
    + skills: Skills
  }
  
  interface Education {
    + title: string
    + list: EducationEntry[]
  }
  
  interface EducationEntry {
    + title: string
    + institution: string
    + url: string
    + description: string
    + startDate: string
    + endDate: string
    + courses: string[]
  }
  
  interface Achievements {
    + title: string
    + list: AchievementEntry[]
  }
  
  interface AchievementEntry {
    + title: string
    + date: string
    + url?: string
    + awarder: string
    + summary: string
  }
  
  interface Skills {
    + title: string
    + list: SkillCategory[]
  }
  
  interface SkillCategory {
    + category: string
    + items: string[]
  }
  
  interface Languages {
    + title: string
    + list: LanguageEntry[]
  }
  
  interface LanguageEntry {
    + name: string
    + level: string
  }
  
  interface Contact {
    + title: string
    + description: string
    + social: string
    + email: string
    + copy: string
    + copied: string
    + form: string
    + name_label: string
    + name_placeholder: string
    + email_label: string
    + email_placeholder: string
    + message_label: string
    + message_placeholder: string
    + send: string
    + sending: string
    + restriction: string
  }
}

package "Composables" {
  class LocalizedData<T> {
    - locale: ref<string>
    - tm: TranslationMethod
    - data: ref<T>
    + useLocalizedData(dataKey: string): {data: ref<T>}
    - loadData(): void
  }
  
  class LocalizedDate {
    + useLocalizedDate()
    + formatDate(date: string): string
  }
}

package "Layout Components" {
  class AppNavbar {
    - showMenu: ref<boolean>
    - mobileNav: ref<HTMLElement>
    + handleClickOutside(event: MouseEvent): void
    + onMounted(): void
    + onBeforeUnmount(): void
  }
  
  class AppFooter {
    + render(): VNode
  }
  
  class LanguageSelector {
    - langDropdown: ref<boolean>
    - selectedLanguageFlag: shallowRef
    - selectedLanguage: ref<string>
    - locale: I18n
    - languageOptions: OptionObject[]
    + changeLanguage(option: OptionObject): void
  }
  
  interface OptionObject {
    + language: string
    + flagIcon: Component
    + code: string
  }
}

package "Section Components" {
  class HomeView {
    + render(): VNode
  }
  
  class HeroSection {
    - heroTitle: computed<string>
    - heroWords: computed<string[]>
    + render(): VNode
  }
  
  class ExperienceSection {
    - jobList: ref<JobEntry[]>
    - locale: ref<string>
    - cvFile: computed<string>
    - cvPreview: computed<string>
    + render(): VNode
  }
  
  class ExperienceSectionEntry {
    + props: JobEntry
    + render(): VNode
  }
  
  class ProjectsSection {
    - main_projects: ref<ProjectEntry[]>
    - other_projects: ref<ProjectEntry[]>
    + render(): VNode
  }
  
  class ProjectSectionCard {
    + props: ProjectEntry
    + render(): VNode
  }
  
  class ProjectSectionAltCard {
    + props: ProjectEntry
    + render(): VNode
  }
  
  class AboutSection {
    - educationOpen: ref<boolean>
    - achievementsOpen: ref<boolean>
    - skillsOpen: ref<boolean>
    - languagesOpen: ref<boolean>
    + render(): VNode
  }
  
  class AboutSectionEducation {
    + props: {open: boolean, toggleable: boolean}
    + render(): VNode
  }
  
  class AboutSectionAchievements {
    + props: {open: boolean, toggleable: boolean}
    + render(): VNode
  }
  
  class AboutSectionSkills {
    + props: {open: boolean, toggleable: boolean}
    + render(): VNode
  }
  
  class AboutSectionLanguages {
    + props: {open: boolean, toggleable: boolean}
    + render(): VNode
  }
  
  class ContactSection {
    - email: string
    - copied: ref<boolean>
    + copyEmail(): void
    + render(): VNode
  }
  
  class ContactSectionForm {
    + render(): VNode
  }
}

package "Shared Components" {
  class GlassButton {
    + props: {title: string, size: string, bg: string}
    + slots: {icon, default}
    + render(): VNode
  }
  
  class CollapsiblePanel {
    + props: {open: boolean, toggleable: boolean}
    + slots: {header, content}
    + render(): VNode
  }
}

package "Icon Components" {
  class GithubIcon {
    + render(): VNode
  }
  
  class LinkedinIcon {
    + render(): VNode
  }
  
  class WhatsappIcon {
    + render(): VNode
  }
  
  class ChevronIcon {
    + render(): VNode
  }
  
  class CopyIcon {
    + render(): VNode
  }
  
  class EnglishIcon {
    + render(): VNode
  }
  
  class FrenchIcon {
    + render(): VNode
  }
}

package "I18n Data" {
  class en_hero {
    + hero: Hero
  }
  
  class en_experience {
    + experience: Experience
  }
  
  class en_projects {
    + projects: Projects
  }
  
  class en_about {
    + about: About
  }
  
  class en_contact {
    + contact: Contact
  }
  
  class fr_hero {
    + hero: Hero
  }
  
  class fr_experience {
    + experience: Experience
  }
  
  class fr_projects {
    + projects: Projects
  }
  
  class fr_about {
    + about: About
  }
  
  class fr_contact {
    + contact: Contact
  }
  
  class messages {
    + en: EnglishMessages
    + fr: FrenchMessages
  }
}

' Relationships - Core
App --> Router : uses
App --> I18n : uses
App --> AppNavbar : contains
App --> AppFooter : contains
Router --> HomeView : routes to

' Relationships - Views and Sections
HomeView --> HeroSection : contains
HomeView --> ExperienceSection : contains
HomeView --> ProjectsSection : contains
HomeView --> AboutSection : contains
HomeView --> ContactSection : contains

' Relationships - Experience Section
ExperienceSection --> ExperienceSectionEntry : contains
ExperienceSection --> GlassButton : uses
ExperienceSection ..> JobEntry : uses
ExperienceSection --> LocalizedData : uses

' Relationships - Projects Section
ProjectsSection --> ProjectSectionCard : contains
ProjectsSection --> ProjectSectionAltCard : contains
ProjectsSection ..> ProjectEntry : uses
ProjectsSection --> LocalizedData : uses

' Relationships - About Section
AboutSection --> AboutSectionEducation : contains
AboutSection --> AboutSectionAchievements : contains
AboutSection --> AboutSectionSkills : contains
AboutSection --> AboutSectionLanguages : contains

' Relationships - Contact Section
ContactSection --> ContactSectionForm : contains
ContactSection --> GlassButton : uses
ContactSection --> GithubIcon : uses
ContactSection --> LinkedinIcon : uses
ContactSection --> WhatsappIcon : uses
ContactSection --> CopyIcon : uses

' Relationships - Hero Section
HeroSection --> GlassButton : uses
HeroSection --> GithubIcon : uses
HeroSection --> LinkedinIcon : uses
HeroSection --> WhatsappIcon : uses
HeroSection ..> Hero : uses

' Relationships - Navbar
AppNavbar --> LanguageSelector : contains
LanguageSelector --> EnglishIcon : uses
LanguageSelector --> FrenchIcon : uses
LanguageSelector --> ChevronIcon : uses
LanguageSelector ..> OptionObject : uses

' Relationships - Collapsible Panels
AboutSectionEducation --|> CollapsiblePanel
AboutSectionAchievements --|> CollapsiblePanel
AboutSectionSkills --|> CollapsiblePanel
AboutSectionLanguages --|> CollapsiblePanel

' Relationships - Type Implementations
Hero --> Profiles : contains
Experience --> JobEntry : contains
Projects --> ProjectEntry : contains
About --> Education : contains
About --> Achievements : contains
About --> Skills : contains
About --> Languages : contains
Education --> EducationEntry : contains
Achievements --> AchievementEntry : contains
Skills --> SkillCategory : contains
Languages --> LanguageEntry : contains

' Relationships - I18n Data
messages --> en_hero : contains
messages --> en_experience : contains
messages --> en_projects : contains
messages --> en_about : contains
messages --> en_contact : contains
messages --> fr_hero : contains
messages --> fr_experience : contains
messages --> fr_projects : contains
messages --> fr_about : contains
messages --> fr_contact : contains

en_hero ..> Hero : implements
en_experience ..> Experience : implements
en_projects ..> Projects : implements
en_about ..> About : implements
en_contact ..> Contact : implements
fr_hero ..> Hero : implements
fr_experience ..> Experience : implements
fr_projects ..> Projects : implements
fr_about ..> About : implements
fr_contact ..> Contact : implements

I18n --> messages : uses

' Composables relationships
LocalizedData --> I18n : uses

@enduml
```

---

## 📝 Class Descriptions

### **Core Application Layer**

#### **App**
- **Type:** Root Vue Component
- **Responsibility:** Main application container
- **Key Features:**
  - Manages scroll-to-top button visibility
  - Handles scroll event listeners
  - Provides smooth scroll functionality
  - Contains router view with fade transitions
- **Lifecycle:**
  - `onMounted()`: Adds scroll event listener
  - `onUnmounted()`: Removes scroll event listener

#### **Router**
- **Type:** Vue Router Instance
- **Responsibility:** Application routing and navigation
- **Configuration:**
  - Uses HTML5 History mode
  - Single route: `/` → HomeView
  - Custom scroll behavior with offset for fixed navbar
  - Smooth scrolling to hash anchors

#### **I18n**
- **Type:** Vue I18n Instance
- **Responsibility:** Internationalization management
- **Configuration:**
  - Legacy mode: false (Composition API)
  - Default locale: 'en'
  - Supported locales: en, fr
  - Messages loaded from structured data files

---

### **Type Definitions Layer**

All interfaces are defined in `types.d.ts` and provide strong typing for the entire application.

#### **Hero Interface**
- Defines the structure for hero section content
- Contains title, subtitle, CTA text, and social profile URLs
- Used by: HeroSection component, en_hero/fr_hero data

#### **Experience Interface**
- Defines professional experience section structure
- Contains list of job entries with timeline data
- Used by: ExperienceSection component, en_experience/fr_experience data

#### **JobEntry Interface**
- Defines individual job/experience entry
- Contains company, position, dates, highlights, description
- Used by: ExperienceSectionEntry component

#### **Projects Interface**
- Defines projects section structure
- Separates main projects from other projects
- Contains metadata like source/website labels
- Used by: ProjectsSection component, en_projects/fr_projects data

#### **ProjectEntry Interface**
- Defines individual project structure
- Contains name, tech stack, image, description, links
- Used by: ProjectSectionCard, ProjectSectionAltCard components

#### **About Interface**
- Aggregates all "About" subsections
- Contains education, achievements, skills, languages
- Used by: AboutSection component, en_about/fr_about data

#### **Education, Achievements, Skills, Languages Interfaces**
- Define subsection structures for About section
- Each contains a title and list of entries
- Used by: Respective AboutSection-* components

#### **Contact Interface**
- Defines contact section content and form labels
- Contains all UI text for contact functionality
- Used by: ContactSection component, en_contact/fr_contact data

---

### **Composables Layer**

#### **LocalizedData<T>**
- **Type:** Composition Function (Generic)
- **Responsibility:** Reactive localized data management
- **Features:**
  - Watches locale changes
  - Automatically reloads data when language switches
  - Returns reactive reference to typed data
  - Uses Vue I18n's `tm()` (translation message) method
- **Usage Pattern:**
  ```typescript
  const { data: jobList } = useLocalizedData<JobEntry[]>('experience.list')
  ```

#### **LocalizedDate**
- **Type:** Composition Function
- **Responsibility:** Date formatting based on locale
- **Features:**
  - Formats dates according to current language
  - Handles "Present" translation for ongoing positions
  - Calculates duration in months/years

---

### **Layout Components Layer**

#### **AppNavbar**
- **Responsibility:** Main navigation bar
- **Features:**
  - Responsive design (desktop/mobile)
  - Mobile hamburger menu with slide-down animation
  - Language selector integration
  - Smooth scroll navigation to sections
  - Click-outside detection to close mobile menu
- **State:**
  - `showMenu`: Controls mobile menu visibility
  - `mobileNav`: Reference to mobile menu DOM element

#### **AppFooter**
- **Responsibility:** Footer section
- **Features:**
  - Copyright information
  - Additional links (if any)
  - Consistent styling with overall theme

#### **LanguageSelector**
- **Responsibility:** Language switching UI
- **Features:**
  - Dropdown menu with flag icons
  - Supports EN/FR (extensible to more languages)
  - Updates entire app content via I18n
  - Updates CV download links to language-specific versions
- **State:**
  - `langDropdown`: Controls dropdown visibility
  - `selectedLanguage`: Current language code
  - `selectedLanguageFlag`: Current flag icon component
  - `languageOptions`: Array of available languages

---

### **Section Components Layer**

#### **HomeView**
- **Type:** View Component
- **Responsibility:** Main page container
- **Features:**
  - Orchestrates all section components
  - Applies AOS (Animate On Scroll) attributes
  - Staggered animation delays for sections

#### **HeroSection**
- **Responsibility:** Landing/hero section
- **Features:**
  - Animated title with word-by-word reveal
  - Subtitle with professional description
  - CTA button ("Let's Collaborate")
  - Social media buttons (GitHub, LinkedIn, WhatsApp)
  - Scroll indicator animation
  - Custom SVG shape divider
- **Computed Properties:**
  - `heroTitle`: Translated title from I18n
  - `heroWords`: Title split into words for animation

#### **ExperienceSection**
- **Responsibility:** Professional experience timeline
- **Features:**
  - Sticky CV preview card with download button
  - Timeline visualization with gradient line
  - List of job entries with expandable details
  - Language-specific CV files
- **Computed Properties:**
  - `cvFile`: Path to language-specific CV PDF
  - `cvPreview`: Path to language-specific CV preview image
- **Data Source:** `useLocalizedData<JobEntry[]>('experience.list')`

#### **ExperienceSectionEntry**
- **Responsibility:** Individual job entry in timeline
- **Props:** JobEntry interface
- **Features:**
  - Company name and position
  - Date range with duration calculation
  - Highlights list
  - Description
  - Timeline dot indicator

#### **ProjectsSection**
- **Responsibility:** Portfolio projects showcase
- **Features:**
  - Main projects with large detailed cards
  - Other projects with compact cards
  - Grid layout (responsive)
  - Custom SVG shape divider
- **Data Sources:**
  - `main_projects`: `useLocalizedData<ProjectEntry[]>('projects.main')`
  - `other_projects`: `useLocalizedData<ProjectEntry[]>('projects.other')`

#### **ProjectSectionCard**
- **Responsibility:** Detailed project card (main projects)
- **Props:** ProjectEntry interface
- **Features:**
  - Project image
  - Tech stack badges
  - Description
  - Links to GitHub, live demo, LinkedIn post
  - Glassmorphism styling

#### **ProjectSectionAltCard**
- **Responsibility:** Compact project card (other projects)
- **Props:** ProjectEntry interface
- **Features:**
  - Simplified layout without image
  - Tech stack list
  - Description
  - GitHub link

#### **AboutSection**
- **Responsibility:** Personal information section
- **Features:**
  - Profile photo with hover rotation effect
  - Personal summary
  - Four collapsible panels (Education, Achievements, Skills, Languages)
  - Interactive expand/collapse on hover or click
- **State:**
  - `educationOpen`, `achievementsOpen`, `skillsOpen`, `languagesOpen`: Control panel states

#### **AboutSection-* Components**
- **Education, Achievements, Skills, Languages**
- **Responsibility:** Collapsible panels for About subsections
- **Props:**
  - `open`: Boolean to control expanded state
  - `toggleable`: Boolean to enable/disable interaction
- **Features:**
  - Extend CollapsiblePanel base component
  - Custom icons for each section
  - Structured data display

#### **ContactSection**
- **Responsibility:** Contact information and form
- **Features:**
  - Email display with copy-to-clipboard functionality
  - Social media buttons
  - Contact form (placeholder)
  - Custom SVG shape divider
- **Methods:**
  - `copyEmail()`: Copies email to clipboard, shows confirmation for 2 seconds

#### **ContactSectionForm**
- **Responsibility:** Contact form UI
- **Features:**
  - Name, email, message fields
  - Submit button
  - Validation (if implemented)
  - Form submission handling (requires backend)

---

### **Shared Components Layer**

#### **GlassButton**
- **Responsibility:** Reusable glassmorphism button
- **Props:**
  - `title`: Accessibility label
  - `size`: 'small' | 'medium' | 'large'
  - `bg`: Background color class
- **Slots:**
  - `icon`: Optional icon slot
  - `default`: Button text content
- **Features:**
  - Glassmorphism effect (backdrop blur, transparency)
  - Hover animations
  - Flexible sizing
  - Icon support

#### **CollapsiblePanel**
- **Responsibility:** Base component for expandable panels
- **Props:**
  - `open`: Controls expanded/collapsed state
  - `toggleable`: Enables/disables user interaction
- **Slots:**
  - `header`: Panel title and icon
  - `content`: Panel body content
- **Features:**
  - Smooth expand/collapse animation
  - Chevron icon rotation
  - Hover effects
  - Click toggle

---

### **Icon Components Layer**

All icon components are simple SVG wrappers:
- **GithubIcon, LinkedinIcon, WhatsappIcon**: Social media icons
- **EnglishIcon, FrenchIcon**: Flag icons for language selector
- **ChevronIcon**: Dropdown indicator
- **CopyIcon**: Clipboard icon
- **EducationIcon, TrophyIcon, SmileIcon**: Section icons

---

### **I18n Data Layer**

#### **en_* / fr_* Data Files**
- **Responsibility:** Static content in each language
- **Structure:**
  - Each file exports a typed object (Hero, Experience, Projects, About, Contact)
  - Contains all text content, labels, and data for respective sections
  - Implements corresponding TypeScript interfaces

#### **messages**
- **Responsibility:** Aggregates all language data
- **Structure:**
  ```typescript
  {
    en: { hero, experience, projects, about, contact },
    fr: { hero, experience, projects, about, contact }
  }
  ```
- **Usage:** Passed to `createI18n()` in main.ts

---

## 🔗 Key Relationships

### **Composition Relationships** (contains)
- App contains AppNavbar, AppFooter, RouterView
- HomeView contains all section components
- Sections contain subsection components
- Components use shared components (GlassButton, CollapsiblePanel)

### **Dependency Relationships** (uses)
- Components use TypeScript interfaces for props/data typing
- Components use composables (LocalizedData, LocalizedDate)
- Components use I18n for translations
- Router uses HomeView for routing

### **Implementation Relationships** (implements)
- Data files implement TypeScript interfaces
- Subsection components extend CollapsiblePanel

### **Association Relationships**
- LocalizedData associates with I18n to fetch translations
- LanguageSelector associates with I18n to change locale
- Components associate with icon components for visual elements

---

## 🏗️ Architecture Patterns

### **1. Component-Based Architecture**
- Modular, reusable Vue 3 components
- Clear separation of concerns
- Single Responsibility Principle

### **2. Composition API Pattern**
- Uses `<script setup>` syntax
- Composables for shared logic
- Reactive state management with `ref()` and `computed()`

### **3. Type-Driven Development**
- Strong TypeScript typing throughout
- Interface-first design
- Type safety for props and data

### **4. Internationalization Pattern**
- Centralized translation management
- Reactive locale switching
- Type-safe translation keys

### **5. Presentational vs. Container Pattern**
- Container components (sections) manage state and data
- Presentational components (cards, entries) receive props
- Clear data flow from parent to child

### **6. Slot-Based Composition**
- GlassButton uses slots for flexibility
- CollapsiblePanel uses slots for customization
- Enables component reusability

---

## 💡 Design Principles Applied

1. **DRY (Don't Repeat Yourself):** Shared components, composables, and type definitions
2. **Single Responsibility:** Each component has one clear purpose
3. **Open/Closed Principle:** Components open for extension (slots, props) but closed for modification
4. **Dependency Inversion:** Components depend on abstractions (interfaces) not concretions
5. **Separation of Concerns:** Layout, logic, styling, and data are separated
6. **Type Safety:** TypeScript ensures compile-time error detection

---

## 🚀 Scalability Considerations

### **Easy to Extend:**
- Add new sections: Create component, add to HomeView
- Add new languages: Create new data files, add to messages
- Add new project: Add entry to projects data file
- Add new icon: Create SVG component in icons folder

### **Maintainable:**
- Clear folder structure
- Type definitions prevent breaking changes
- Composables encapsulate reusable logic
- Consistent naming conventions

### **Performance:**
- Lazy loading potential for routes (currently single route)
- Component-level code splitting
- Optimized images (WebP format)
- Minimal dependencies

