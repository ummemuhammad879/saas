@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
@import url('https://cdn.jsdelivr.net/npm/jameel-noori@1.1.2/dist/JameelNoori.css');

@layer base {
  :root {
    --background: 210 20% 98%;
    --foreground: 220 25% 10%;

    --card: 0 0% 100%;
    --card-foreground: 220 25% 10%;

    --popover: 0 0% 100%;
    --popover-foreground: 220 25% 10%;

    --primary: 215 80% 48%;
    --primary-foreground: 0 0% 100%;

    --secondary: 210 15% 93%;
    --secondary-foreground: 220 25% 10%;

    --muted: 210 15% 95%;
    --muted-foreground: 215 12% 50%;

    --accent: 160 60% 40%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 72% 51%;
    --destructive-foreground: 0 0% 100%;

    --warning: 45 93% 47%;
    --warning-foreground: 45 93% 12%;

    --success: 142 71% 45%;
    --success-foreground: 0 0% 100%;

    --border: 214 20% 88%;
    --input: 214 20% 88%;
    --ring: 215 80% 48%;

    --radius: 0.625rem;

    --sidebar-background: 220 25% 10%;
    --sidebar-foreground: 210 15% 90%;
    --sidebar-primary: 215 80% 56%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 220 20% 18%;
    --sidebar-accent-foreground: 210 15% 90%;
    --sidebar-border: 220 20% 20%;
    --sidebar-ring: 215 80% 56%;
  }

  .dark {
    --background: 220 25% 8%;
    --foreground: 210 15% 93%;

    --card: 220 22% 12%;
    --card-foreground: 210 15% 93%;

    --popover: 220 22% 12%;
    --popover-foreground: 210 15% 93%;

    --primary: 215 80% 56%;
    --primary-foreground: 0 0% 100%;

    --secondary: 220 20% 18%;
    --secondary-foreground: 210 15% 93%;

    --muted: 220 20% 18%;
    --muted-foreground: 215 12% 55%;

    --accent: 160 60% 45%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 62% 30%;
    --destructive-foreground: 0 0% 100%;

    --warning: 45 93% 47%;
    --warning-foreground: 45 93% 12%;

    --success: 142 71% 45%;
    --success-foreground: 0 0% 100%;

    --border: 220 20% 20%;
    --input: 220 20% 20%;
    --ring: 215 80% 56%;

    --sidebar-background: 220 28% 6%;
    --sidebar-foreground: 210 15% 90%;
    --sidebar-primary: 215 80% 56%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 220 25% 14%;
    --sidebar-accent-foreground: 210 15% 90%;
    --sidebar-border: 220 25% 14%;
    --sidebar-ring: 215 80% 56%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-sans;
    font-family: 'IBM Plex Sans', system-ui, sans-serif;
  }

  body[dir="rtl"] {
    font-family: 'JameelNoori', 'IBM Plex Sans', system-ui, sans-serif;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'IBM Plex Sans', system-ui, sans-serif;
    font-weight: 700;
  }

  [dir="rtl"] h1, 
  [dir="rtl"] h2, 
  [dir="rtl"] h3, 
  [dir="rtl"] h4, 
  [dir="rtl"] h5, 
  [dir="rtl"] h6 {
    font-family: 'JameelNoori', 'IBM Plex Sans', system-ui, sans-serif;
  }

  code, pre, .font-mono {
    font-family: 'JetBrains Mono', monospace;
  }

  .urdu-text {
    font-family: 'JameelNoori', 'IBM Plex Sans', system-ui, sans-serif;
  }
}

@layer components {
  .low-confidence-cell {
    @apply bg-yellow-100 border-2 border-yellow-400 dark:bg-yellow-900/30 dark:border-yellow-600;
  }
}
