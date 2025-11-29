# Resume App

A small, lightweight resume builder built with React + Vite. This app lets users enter and preview personal information, education entries, and work experience in a simple, form-driven UI.

## ✅ Features
- Edit and preview mode for each section (Personal Info, Education, Experience)
- Add/remove multiple education and experience entries
- Minimal React component structure and simple CSS for styling

## 💻 Tech stack
- React 19
- Vite (dev server & build)
- ESLint for linting


## Usage
- Fill the form fields in each section and click Submit to switch to preview mode.
- Use Add / Remove buttons to manage multiple Education and Experience entries.
- Click Edit to return to the form for updates.

## Project structure
```
src/
  App.jsx                 # App layout and wrapped sections
  main.jsx                # React entry file
  components/
    GeneralInfo.jsx       # Personal info form + preview component
    Education.jsx         # Education form, add/remove entries
    Experience.jsx        # Experience form, add/remove entries
    SectionWrapper.jsx    # Common section wrapper used by others
  styles/                 # CSS files for sections
```


Made with ❤️ and React.
