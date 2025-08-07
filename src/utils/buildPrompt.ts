export const theme = {
  name: 'Default Light Theme',
  description:
    'Modern minimal light theme with blue primary accents and clean UI surfaces.',
  colors: {
    primary: '#1D4ED8', // blue-700
    secondary: '#6B7280', // gray-500
    background: '#FFFFFF',
    surface: '#F9FAFB',
    border: '#E5E7EB',
    textPrimary: '#111827',
    textSecondary: '#6B7280',
    error: '#EF4444',
    success: '#10B981',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    headingWeight: 600,
    bodyWeight: 400,
    baseFontSize: '16px',
  },
  borderRadius: {
    default: '8px',
    card: '12px',
    button: '6px',
  },
  spacing: {
    baseUnit: 8,
  },
  states: {
    darkMode: false,
    highContrastMode: false,
  },
};

export const layout = {
  name: 'Modular Layout with Responsive Components',
  description:
    'Layout includes top navbar, left sidebar, and bottom tab bar for mobile. Designed using an 8pt grid system.',
  components: {
    sidebar: {
      position: 'left',
      collapsible: true,
      isOpenByDefault: true,
      description: 'Contains navigation links and collapses on mobile view.',
    },
    navbar: {
      fixed: true,
      visible: true,
      actions: ['search', 'notifications', 'profile'],
      description: 'Top navigation bar with user and system-level actions.',
    },
    // footer: {
    //   visible: true,
    //   description: 'Simple bottom footer for links and metadata.',
    // },
    tabBar: {
      visibleOnMobile: true,
      activeTab: 'home',
      tabs: ['home', 'explore', 'account'],
      description: 'Bottom navigation bar for mobile users.',
    },
  },
  behavior: {
    scrollRestoration: true,
    transitionEffect: 'fade', // can be 'fade', 'slide', 'none'
  },
  gridSystem: {
    baseSpacing: 8,
    columnCount: 12,
  },
  responsiveBreakpoints: {
    xs: 0,
    sm: 600,
    md: 960,
    lg: 1280,
    xl: 1920,
  },
};

export const generateListOfScreenPrompt = (screen_data: string) => `
You are a senior product analyst and UX designer.

Then, based on the **Product Description**, perform the following tasks:
1. Identify all key **screens** required to build the application.
2. For each screen, return structured data in **valid JSON format**.

Each JSON object must include:
- "page_title": A clear, concise title for the screen.
- "description": The purpose and primary function of the screen.
- "components": A list of major UI components that are **unique to the main content area of this screen**.
    > **CRITICAL**: Do NOT include any components from the Global Layout (e.g., "navbar", "sidebar", "footer") in this list. For example, list "User Profile Form" but not "Navbar".
- "user_actions": A list of primary user interactions or flows originating from this screen.

**Return only a JSON array starting with [ and ending with ]. No markdown formatting, no comments, and no explanation.**

---

### Product Description:
"""
${screen_data}
"""
`;
// export const defaultTheme = {
//   style: 'Modern minimal, light theme',
//   primary_color: '#0056D2',
//   font_family: 'Inter or SF Pro',
// };

// export const defaultLayout = `Modular layout with edge-to-edge visuals. Top navigation bar with bottom tab navigation (for mobile). Grid layout with 8pt spacing system. Full-width components for immersive movie browsing.`;

// export const defaultDesignSystem = {
//   typography: 'Inter or SF Pro, bold headings, readable body text',
//   components: [
//     'Cards',
//     'Buttons',
//     'Tab bar',
//     'Date/time picker',
//     'Interactive seat map',
//     'Modals',
//     'Carousels',
//   ],
//   animations: [
//     'Smooth transitions',
//     'Dim overlays',
//     'Zoom effects on interaction',
//   ],
//   style: 'Consistent elevation, shadows, and spacing using an 8pt grid',
//   colors: {
//     primary: '#0056D2',
//     secondary: '#4E5D78',
//     neutral: {
//       light: '#F4F5F7',
//       base: '#D9DCE1',
//       dark: '#6B7280',
//     },
//     background: '#FFFFFF',
//     surface: '#FAFAFA',
//     error: '#D32F2F',
//     success: '#2E7D32',
//     text: {
//       primary: '#1A1A1A',
//       secondary: '#4F4F4F',
//       disabled: '#9E9E9E',
//     },
//     shadow: '#0000001A',
//   },
// };

// export const generateListOfScreenPrompt = (screen_data: string) =>
//   `You are a senior product analyst and UX designer.

// Based on the product description and design system provided below, your task is to:

// 1. Identify and list all the key **screens** required to build this application.
// 2. For each screen, return structured data in **valid JSON format**, including:

//    - "page_title": Title of the screen.
//    - "description": Purpose and functionality of the screen.
//    - "components": List of major UI components expected on the screen.
//    - "user_actions": List of expected user interactions or flows on this screen.
//    - "theme": JSON object including:
//        - "visual_style": e.g. "Modern minimal, light"
//        - "primary_color": HEX code (e.g. "#0056D2")
//        - "font_family": e.g. "Inter" or "SF Pro"
//    - "layout": General layout structure and responsiveness of the screen.
//    - "design_system": JSON object including:
//        - "typography": e.g. "Inter or SF Pro, bold headings, readable body text"
//        - "components": List of UI components used
//        - "animations": List of animation styles or effects
//        - "style": Description of layout rules, grid system, spacing
//        - "colors": JSON object with all color values (e.g. primary, secondary, neutral shades, text colors, etc.)

// > Important: Return actual values for **font_family**, **primary_color**, and **component names**. Do not say "same as above" or copy the section heading.

// This JSON output will be used for automated UI/UX context generation.

// **Return only the JSON array or object. No markdown formatting, no extra explanation.**

// Output must start directly with \`{\` or \`[\` and contain only valid JSON. Do not include comments, explanations, or markdown formatting.

// ---

// ### Product Description:
// """
// ${screen_data}
// """

// ### Design Theme:
// ${JSON.stringify(defaultTheme, null, 2)}

// ### Layout:
// ${defaultLayout}

// ### Design System:
// ${JSON.stringify(defaultDesignSystem, null, 2)}
// `;

export const generateScreenContent = (
  screenData: any,
  requirementNote?: string
) => {
  const screenDataString =
    typeof screenData === 'string'
      ? screenData
      : JSON.stringify(screenData, null, 2).replace(/`/g, "'"); // sanitize backticks

  const pageTitle = screenData?.page_title || 'Untitled Screen';
  const today = new Date();
  const formattedDate = today.toISOString().split('T')[0]; // YYYY-MM-DD

  return `# UI/UX Specification: ${pageTitle} Screen
**Document Version:** 1.0
**Author:** Senior UI/UX Designer
**Date:** ${formattedDate}

---

You are a senior UI/UX designer preparing a **developer-ready specification document** for a single screen in a digital product.

Your task is to generate a **detailed, markdown-formatted UI/UX specification** for the screen described in the JSON data below. This data includes the **theme, layout, design system**, and the **specific screen definition**.

---

## 🔍 Objective

- Ensure that the screen adheres strictly to the provided design system.
- Maintain **consistency with components and patterns used across other screens**.
- When reusing shared components or layouts, **reference the match** explicitly.
- If the screen introduces a unique pattern or visual deviation, **justify and document the reason**.

${
  requirementNote
    ? `\n---\n\n## 📝 User Requirement\n\n${requirementNote}\n`
    : ''
}

---

## 📄 JSON Input

~~~json
${screenDataString}
~~~

---

## 📘 Output Format: Specification Document

Use markdown with the following required sections:

---

### 1. **Screen Overview**
- Explain the screen’s purpose, the user’s goals, and its role in the overall flow.
- Mention dependencies or navigational entry points (e.g., previous/next screens).

### 2. **Layout & Grid System**
- Describe the visual structure and spacing based on the provided layout and 8pt grid.
- List all zones (e.g., top nav, content blocks, side panels, footers).
- Match layout zones with similar screen structures if applicable.

### 3. **Component Breakdown**
- For each component listed in the screen:
  - Name, role, and interaction purpose.
  - Layout rules (width, padding, spacing).
  - Visual styling (colors, borders, shadows).
  - Match with shared/reused components across the product (e.g., "Same card as Home screen").
  - If unique, clearly justify why it's not reused.

### 4. **UX Interactions & States**
- Describe every interactive element’s behaviors.
- Include hover, focus, active, loading, and error/validation states.
- Describe transitions or animation behaviors where relevant.
- If interactions are reused from other screens, mention that.

### 5. **Visual Style Guide**
- Summarize **exact color codes**, **typography** (font, size, weight), and **spacing tokens** used on this screen.
- Clearly highlight the **font_family** used (e.g., **Manrope**, **Inter**, etc.) and match it to design system typography.
- Ensure everything aligns with the provided design system object.
- If visual deviations exist, explain why and how they are handled.

### 6. **Accessibility Notes**
- ARIA roles, tab indexing, keyboard navigation.
- Ensure compliance with WCAG 2.1 AA (text contrast, interactive target sizes).
- Mention any consistent accessibility patterns reused from other screens.

### 7. **Responsiveness**
- Explain how the layout and components adapt across breakpoints:
  - Mobile (≤600px)
  - Tablet (601–960px)
  - Desktop (≥961px)
- List any elements that collapse, reorder, or resize responsively.

---

### 🧩 Cross-Screen Consistency

When describing each component or layout block:
- Indicate if it **uses or extends components from other screens**.
- If the same component exists in another screen (e.g., “CourseCard” on \`/home\` and \`/browse\`), mention this.
- Avoid duplicating new components unless absolutely necessary.

---

Only output the full markdown spec document. Do **not** include raw JSON again or explanation outside the markdown.`;
};
