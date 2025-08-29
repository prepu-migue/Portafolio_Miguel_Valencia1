const theme = {
  colors: {
    // Primary purple gradient colors
    primary: "#8b5cf6", // Vibrant purple
    primaryLight: "#a78bfa", // Light purple
    primaryDark: "#7c3aed", // Deep purple
    secondary: "#6366f1", // Indigo blue
    accent: "#06b6d4", // Cyan accent
    accentLight: "#22d3ee",
    
    // Modern gradient backgrounds
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", // Purple-blue gradient
    backgroundAlt: "#f8faff", // Very light purple tint
    backgroundCard: "rgba(255, 255, 255, 0.95)", // Semi-transparent white
    surface: "#ffffff",
    
    // Glass morphism effect
    glassBackground: "rgba(255, 255, 255, 0.1)",
    glassBorder: "rgba(255, 255, 255, 0.2)",
    
    // Text colors optimized for purple background
    text: "#1e1b4b", // Dark indigo
    textMuted: "#6b7280", // Muted gray
    textLight: "#9ca3af", // Light gray
    textOnPrimary: "#ffffff", // White text on purple
    
    // Border colors
    border: "rgba(139, 92, 246, 0.2)", // Purple with opacity
    borderLight: "rgba(139, 92, 246, 0.1)",
    
    // Status colors
    success: "#10b981", // Emerald green
    warning: "#f59e0b", // Amber
    error: "#ef4444", // Red
    info: "#06b6d4", // Cyan
    
    // Dark mode colors (enhanced for purple theme)
    dark: {
      background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)", // Dark purple gradient
      backgroundAlt: "#1e1b4b", // Dark indigo
      backgroundCard: "rgba(30, 27, 75, 0.8)", // Semi-transparent dark
      surface: "#312e81", // Dark purple
      text: "#f1f5f9", // Light gray
      textMuted: "#cbd5e1", // Muted light
      border: "rgba(139, 92, 246, 0.3)", // Purple border for dark
      glassBackground: "rgba(30, 27, 75, 0.3)",
      glassBorder: "rgba(139, 92, 246, 0.3)",
    },
  },
  
  // Enhanced spacing scale
  spacing: {
    xs: "0.25rem", // 4px
    sm: "0.5rem", // 8px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    "2xl": "3rem", // 48px
    "3xl": "4rem", // 64px
    "4xl": "6rem", // 96px
    "5xl": "8rem", // 128px
  },
  
  fontSize: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
    "6xl": "3.75rem", // 60px
  },
  
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  
  // Enhanced border radius
  borderRadius: {
    none: "0",
    sm: "0.375rem", // 6px
    md: "0.5rem", // 8px
    lg: "0.75rem", // 12px
    xl: "1rem", // 16px
    "2xl": "1.5rem", // 24px
    "3xl": "2rem", // 32px
    full: "9999px",
  },
  
  // Enhanced shadows with purple tints
  shadows: {
    sm: "0 1px 2px 0 rgba(139, 92, 246, 0.05)",
    md: "0 4px 6px -1px rgba(139, 92, 246, 0.1), 0 2px 4px -2px rgba(139, 92, 246, 0.1)",
    lg: "0 10px 15px -3px rgba(139, 92, 246, 0.1), 0 4px 6px -4px rgba(139, 92, 246, 0.1)",
    xl: "0 20px 25px -5px rgba(139, 92, 246, 0.1), 0 8px 10px -6px rgba(139, 92, 246, 0.1)",
    "2xl": "0 25px 50px -12px rgba(139, 92, 246, 0.25)",
    inner: "inset 0 2px 4px 0 rgba(139, 92, 246, 0.05)",
    glow: "0 0 20px rgba(139, 92, 246, 0.3)", // Purple glow effect
  },
  
  breakpoints: {
    xs: "475px",
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
  
  // Enhanced transitions
  transitions: {
    fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
    normal: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
    slow: "500ms cubic-bezier(0.4, 0, 0.2, 1)",
    bounce: "500ms cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  },
  
  // Animation keyframes
  animations: {
    fadeIn: "fadeIn 0.5s ease-in-out",
    slideUp: "slideUp 0.3s ease-out",
    pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
    float: "float 3s ease-in-out infinite",
  },
  
  // Backdrop blur values
  blur: {
    sm: "4px",
    md: "8px",
    lg: "16px",
    xl: "24px",
  },
}

export default theme