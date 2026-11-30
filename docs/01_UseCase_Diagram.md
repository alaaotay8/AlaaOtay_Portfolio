# Use Case Diagram - AlaaOtay Portfolio

## 🎯 Purpose
This diagram illustrates all possible interactions between users (visitors) and the portfolio system, showing the main functionalities available.

---

## 📊 Use Case Diagram (PlantUML)

```plantuml
@startuml
left to right direction
skinparam packageStyle rectangle

actor "Visitor" as visitor
actor "Recruiter" as recruiter
actor "Potential Client" as client

rectangle "AlaaOtay Portfolio System" {
  usecase "View Portfolio" as UC1
  usecase "Browse Sections" as UC2
  usecase "View Hero Section" as UC3
  usecase "View Experience" as UC4
  usecase "View Projects" as UC5
  usecase "View About Section" as UC6
  usecase "Contact Owner" as UC7
  
  usecase "Switch Language" as UC8
  usecase "Download CV" as UC9
  usecase "Navigate Menu" as UC10
  usecase "Scroll to Section" as UC11
  
  usecase "View Project Details" as UC12
  usecase "Visit External Links" as UC13
  usecase "Copy Email Address" as UC14
  usecase "Submit Contact Form" as UC15
  
  usecase "View Social Profiles" as UC16
  usecase "Expand Collapsible Panels" as UC17
  usecase "View Skills & Education" as UC18
  usecase "View Achievements" as UC19
  usecase "View Languages" as UC20
}

' Primary Actor Relationships
visitor --> UC1
recruiter --|> visitor
client --|> visitor

' Use Case Relationships
UC1 ..> UC2 : <<include>>
UC2 ..> UC3 : <<include>>
UC2 ..> UC4 : <<include>>
UC2 ..> UC5 : <<include>>
UC2 ..> UC6 : <<include>>
UC2 ..> UC7 : <<include>>

UC1 ..> UC8 : <<extend>>
UC1 ..> UC10 : <<extend>>
UC1 ..> UC11 : <<extend>>

UC4 ..> UC9 : <<extend>>
UC5 ..> UC12 : <<include>>
UC5 ..> UC13 : <<extend>>

UC7 ..> UC14 : <<extend>>
UC7 ..> UC15 : <<extend>>
UC7 ..> UC16 : <<include>>

UC6 ..> UC17 : <<extend>>
UC6 ..> UC18 : <<include>>
UC6 ..> UC19 : <<include>>
UC6 ..> UC20 : <<include>>

@enduml
```

---

## 📝 Use Case Descriptions

### **Primary Use Cases**

#### **UC1: View Portfolio**
- **Actor:** Visitor
- **Description:** User accesses the portfolio website and views the landing page
- **Preconditions:** User has internet access and a web browser
- **Postconditions:** Portfolio homepage is displayed with all sections
- **Flow:**
  1. User navigates to the portfolio URL
  2. System loads the application
  3. System displays Hero section with animations
  4. All sections are rendered and accessible

---

#### **UC2: Browse Sections**
- **Actor:** Visitor
- **Description:** User navigates through different portfolio sections
- **Includes:** View Hero, Experience, Projects, About, Contact sections
- **Flow:**
  1. User scrolls down the page
  2. AOS animations trigger as sections come into view
  3. User can click navigation links to jump to specific sections

---

#### **UC3: View Hero Section**
- **Actor:** Visitor
- **Description:** User views the main landing section with title and CTA
- **Features:**
  - Animated title with word-by-word reveal
  - Professional subtitle
  - Social media buttons (GitHub, LinkedIn, WhatsApp)
  - "Let's Collaborate" CTA button
  - Scroll indicator animation

---

#### **UC4: View Experience**
- **Actor:** Visitor (especially Recruiters)
- **Description:** User views professional experience timeline
- **Features:**
  - Timeline visualization with job entries
  - CV preview image
  - Download CV button (language-specific)
  - Expandable job descriptions
  - Highlights and responsibilities
- **Extension:** UC9 - Download CV

---

#### **UC5: View Projects**
- **Actor:** Visitor
- **Description:** User browses portfolio projects
- **Features:**
  - Main projects with detailed cards (image, tech stack, description)
  - Smaller project cards for additional work
  - Links to GitHub repositories
  - Links to live demos
  - LinkedIn post references
- **Extensions:** 
  - UC12: View detailed project information
  - UC13: Visit external project links

---

#### **UC6: View About Section**
- **Actor:** Visitor
- **Description:** User learns about the portfolio owner
- **Features:**
  - Profile photo with hover effect
  - Personal summary
  - Collapsible panels for:
    - Education (UC18)
    - Achievements (UC19)
    - Skills (UC18)
    - Languages (UC20)
- **Extension:** UC17 - Expand/collapse panels

---

#### **UC7: Contact Owner**
- **Actor:** Visitor (especially Recruiters/Clients)
- **Description:** User initiates contact with portfolio owner
- **Features:**
  - Email display with copy-to-clipboard
  - Social media links
  - Contact form (if implemented)
- **Extensions:**
  - UC14: Copy email address
  - UC15: Submit contact form
  - UC16: Visit social profiles

---

### **Secondary Use Cases**

#### **UC8: Switch Language**
- **Actor:** Visitor
- **Description:** User changes the portfolio language between English and French
- **Flow:**
  1. User clicks language selector in navbar
  2. Dropdown menu appears with language options
  3. User selects desired language
  4. System updates all content using Vue I18n
  5. CV links update to language-specific versions

---

#### **UC9: Download CV**
- **Actor:** Recruiter
- **Description:** User downloads the portfolio owner's resume
- **Preconditions:** User is viewing the Experience section
- **Flow:**
  1. User clicks "Download CV" button
  2. System opens language-specific PDF in new tab
  3. User can save or print the CV

---

#### **UC10: Navigate Menu**
- **Actor:** Visitor
- **Description:** User uses the navigation bar to jump between sections
- **Features:**
  - Desktop: Horizontal menu with hover effects
  - Mobile: Hamburger menu with slide-down animation
  - Smooth scroll to target section
  - Active section highlighting

---

#### **UC11: Scroll to Section**
- **Actor:** Visitor
- **Description:** User scrolls to specific section using anchor links
- **Flow:**
  1. User clicks navigation link or CTA button
  2. System smoothly scrolls to target section
  3. Section appears with 80px offset (navbar height)

---

#### **UC14: Copy Email Address**
- **Actor:** Visitor
- **Description:** User copies email to clipboard
- **Flow:**
  1. User clicks "Copy" button next to email
  2. System copies email to clipboard
  3. Button shows "Copied" confirmation for 2 seconds
  4. Button returns to normal state

---

#### **UC16: View Social Profiles**
- **Actor:** Visitor
- **Description:** User visits external social media profiles
- **Platforms:**
  - GitHub (view code repositories)
  - LinkedIn (professional profile)
  - WhatsApp (direct messaging)
- **Flow:**
  1. User clicks social media icon
  2. System opens link in new tab
  3. User is redirected to external platform

---

#### **UC17: Expand Collapsible Panels**
- **Actor:** Visitor
- **Description:** User expands/collapses information panels in About section
- **Interaction:**
  - Mouse hover: Panel expands automatically
  - Click: Toggle panel state
- **Panels:**
  - Education details
  - Achievements & certifications
  - Technical skills by category
  - Language proficiency

---

## 🎭 Actor Descriptions

### **Visitor**
- General user browsing the portfolio
- Interested in learning about the developer
- May be exploring for inspiration or curiosity

### **Recruiter**
- Specialized visitor looking to evaluate candidate
- Focuses on Experience, Skills, and CV download
- Needs quick access to contact information
- Interested in project complexity and tech stack

### **Potential Client**
- Visitor seeking to hire for a project
- Focuses on Projects section and technical capabilities
- Interested in contacting for collaboration
- Evaluates quality of work and expertise

---

## 🔄 Use Case Relationships

### **<<include>>** (Mandatory)
- **UC1 includes UC2:** Viewing portfolio always includes browsing sections
- **UC2 includes UC3-UC7:** Browsing sections includes viewing all main sections
- **UC5 includes UC12:** Viewing projects includes seeing project details
- **UC6 includes UC18-UC20:** About section includes skills, education, achievements, languages
- **UC7 includes UC16:** Contact section includes social profile links

### **<<extend>>** (Optional)
- **UC1 extends to UC8:** User may optionally switch language
- **UC1 extends to UC10, UC11:** User may optionally use navigation features
- **UC4 extends to UC9:** User may optionally download CV
- **UC5 extends to UC13:** User may optionally visit external project links
- **UC6 extends to UC17:** User may optionally expand collapsible panels
- **UC7 extends to UC14, UC15:** User may optionally copy email or submit form

---

## 💡 Key Insights

1. **User-Centric Design:** All use cases focus on visitor needs (information discovery, contact, evaluation)
2. **Progressive Disclosure:** Information is layered (collapsible panels, expandable sections)
3. **Multilingual Support:** Language switching affects all content dynamically
4. **External Integration:** Multiple touchpoints for external engagement (GitHub, LinkedIn, WhatsApp)
5. **Recruiter-Optimized:** CV download and experience timeline cater to hiring workflows
6. **No Authentication:** Public portfolio with no login/registration requirements
7. **Static Content:** All data is pre-defined (no dynamic backend interactions)

---

## 🚀 Future Extensions (Not Currently Implemented)

- **UC15: Submit Contact Form** - Currently not functional, would require backend integration
- **Blog Section** - Could add use cases for reading articles
- **Admin Panel** - For dynamic content management
- **Analytics Dashboard** - Track visitor interactions
- **Dark Mode Toggle** - Theme switching capability

