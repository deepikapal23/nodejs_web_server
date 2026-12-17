# Simple Node.js Web Server

## Objective
Create a basic web server using Node.js's built-in `http` module. The server displays a different HTML page for each route.

## Project structure

```text
NodeJS_Web_Server/
├── server.js
├── pages/
│   ├── home.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── public/
│   └── css/
│       └── style.css
└── README.md
```

## Requirements
- Install Node.js on your computer.
- No external npm packages are required.

## How to run

1. Extract the ZIP folder.
2. Open the project folder in VS Code.
3. Open the terminal in that folder.
4. Run:

   ```bash
   node server.js
   ```

5. You should see that the server is running at `http://localhost:3000`.
6. Open the routes below in your browser.

## Available routes

| Route | Page |
|---|---|
| `/` | Home page |
| `/Home` | Home page |
| `/About` | About page |
| `/Contact` | Contact page |
| Any other route | Custom 404 page |

## HTTP status codes
- `200 OK` — the requested page or stylesheet was served successfully.
- `404 Not Found` — the requested route does not exist.
- `500 Internal Server Error` — a requested file could not be read.

## Stop the server
Press `Ctrl + C` in the terminal.

## Note
The contact details shown on the Contact page are sample details for demonstration.
