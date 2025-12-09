# Quick File Copy Guide

## Step 1: Copy Your Profile Image
1. Locate your profile photo (the one you shared)
2. Rename it to `profile.jpg`
3. Copy it to the `public` folder in your project
4. Replace the existing `public/profile.jpg` file

**Windows Command:**
```cmd
copy "C:\Users\priya\Downloads\your-photo.jpg" "public\profile.jpg"
```

## Step 2: Copy Your Resume PDF
1. Locate your resume PDF file (from Downloads folder: `Bowya Resume%20(1)%202(2).pdf`)
2. Copy it to the `public` folder
3. Rename it to `resume.pdf`

**Windows Command:**
```cmd
copy "C:\Users\priya\Downloads\Bowya Resume%20(1)%202(2).pdf" "public\resume.pdf"
```

## Step 3: Test Your Portfolio
```cmd
npm run dev
```

Then open your browser and visit the local URL shown in the terminal (usually http://localhost:5173)

## What to Check:
- ✅ Profile image appears on About page
- ✅ Download Resume button works on both Home and About pages
- ✅ Resume downloads as "V_Bowyashree_Resume.pdf"
- ✅ All pages look professional with the new dark theme
- ✅ Hover effects work on cards and buttons
