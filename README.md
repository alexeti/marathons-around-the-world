# Marathons Around The World

A React + TypeScript app to explore 42K marathons around the world.

## Features

- Marathon cards ordered from January to December
- Race date
- Visa note
- City image
- Official website link
- Race-date reminder form saved in localStorage
- Responsive layout: 5 cards desktop, 2-3 tablet, 1 mobile

## Tech Stack

- React
- TypeScript
- Vite
- CSS

## Getting Started

### Clone the Repository

```bash
git clone <repo-url>
cd marathons-around-the-world
```

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Note

The reminder feature is MVP-only. It saves reminders in localStorage and does not send real emails yet.

A future version can connect to a backend/email provider like Supabase + Resend.
