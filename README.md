# User Portal

A personal area for users, built with React as a team course project.
Each user has their own to-do list, posts with comments, and photo albums.

## Features

- Two-step registration, login, and private pages for signed-in users.
- **Todos:** add, edit, complete, delete, search and sort.
- **Posts:** view your own posts or everyone's, and add, edit and delete posts and comments.
- **Albums:** photos load in pages, with a "load more" button.
- Clear messages for a lost connection, a timeout and each kind of server error.

## Tech stack

React 19, React Router 7, Vite, and `json-server` as a REST API.

## How it works

- **One hook for all collections.** `useItemsCollection` handles loading, paging, adding, updating and deleting for every kind of item, so the pages only define what is special about them.
- **Ownership checks.** The hook refuses to change an item that the current user may not edit.
- **Locked items.** An item is locked while its request is running, which prevents double clicks and conflicting changes.
- **Smaller requests.** Updates are sent with `PATCH` and include only the fields that changed.
- **Routes in one place.** All paths are built in `routes/appPaths.js`, and `ProtectedRoute` guards the private pages.

```
client/src/
├── api/               # Requests and error messages
├── context/           # The signed-in user
├── hooks/             # Shared logic
├── pages/             # Login, Register, Home, Info, Todos, Posts, Albums
├── routes/            # Paths and route guards
├── sharedComponents/  # Reusable UI
└── validation/        # Form rules
server/
└── db.json            # Demo data
```

## Run it

Start the server, on port 3001:

```bash
cd server
npm install
npm start
```

In a second terminal, start the client:

```bash
cd client
npm install
npm run dev
```

Open the address that Vite prints, and register a new user.

## Limitations

This is a learning project. `json-server` has no real authentication, and passwords are stored as plain text, so do not enter a real password.
