## Packages
framer-motion | Complex animations and page transitions
react-dropzone | Drag and drop file uploads
clsx | Utility for conditional classes (often used with tailwind-merge)
tailwind-merge | Utility for merging tailwind classes

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  display: ["var(--font-display)"],
  sans: ["var(--font-sans)"],
}

API Endpoints:
POST /api/images (multipart/form-data)
GET /api/images
DELETE /api/images/:id
