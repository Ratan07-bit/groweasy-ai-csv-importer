# GrowEasy AI CSV Importer

## Overview

An AI-powered CSV Importer that intelligently maps any CSV format into GrowEasy CRM records using Groq Llama 3.3.

## Features

- CSV Upload (Drag & Drop / File Picker)
- CSV Preview
- AI-powered CRM Field Extraction
- Dynamic Column Mapping
- Batch Processing
- Import Summary
- Skipped Records
- Loading States
- Error Handling
- Responsive UI

## Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- PapaParse

### Backend
- Node.js
- Express.js
- TypeScript
- Groq SDK

### AI
- Llama 3.3 70B (Groq)

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create `backend/.env`

```env
GROQ_API_KEY=your_api_key
PORT=5001
```

## Folder Structure

```text
frontend/
backend/
```

## Author

Ratan Teja