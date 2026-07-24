/**
 * Lightweight UI string dictionary for Hindi/English.
 * Stored, reusable content (crops, schemes) uses paired _hi/_en database
 * columns instead — see .claude/skills/internationalization.md.
 */
export const dictionary = {
  hi: {
    dashboard: {
      title: "मेरे खेत",
      subtitle: "आपके खेतों और फसलों की जानकारी",
      addField: "खेत जोड़ें",
      areaAcres: "एकड़",
      noFields: "अभी कोई खेत जोड़ा नहीं गया है।",
      noFieldsAction: "अपना पहला खेत जोड़ें",
      healthGood: "अच्छी स्थिति",
      healthModerate: "ध्यान दें",
      healthPoor: "समस्या",
      tasks: "आज के काम",
      noTasks: "आज कोई काम बाकी नहीं है।",
    },
  },
  en: {
    dashboard: {
      title: "My Fields",
      subtitle: "Overview of your fields and crops",
      addField: "Add Field",
      areaAcres: "acres",
      noFields: "No fields added yet.",
      noFieldsAction: "Add your first field",
      healthGood: "Good",
      healthModerate: "Needs attention",
      healthPoor: "Problem",
      tasks: "Today's Tasks",
      noTasks: "No tasks left for today.",
    },
  },
} as const

export type AppLanguage = keyof typeof dictionary
