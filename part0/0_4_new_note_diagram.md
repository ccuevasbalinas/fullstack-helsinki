
```mermaid
sequenceDiagram
    participant BROWSER
    participant SERVER

    Note over BROWSER: User writes new note.
    Note over BROWSER: Users presses Save button.

    BROWSER->>SERVER: HTTP POST https://studies.cs.helsinki.fi/exampleapp/new_note

    Note over SERVER: Server receives content. It creates new note and returns 302 status code.

    SERVER-->>BROWSER: HTTP 302 Found - Redirect to /exampleapp/notes

    Note over BROWSER: Browser reloads page and requests notes.

    BROWSER->>SERVER: HTTP GET https://studies.cs.helsinki.fi/exampleapp/notes
    SERVER-->>BROWSER: HTML document

    BROWSER->>SERVER: HTTP GET https://studies.cs.helsinki.fi/exampleapp/main.css
    SERVER-->>BROWSER: main.css

    BROWSER->>SERVER: HTTP GET https://studies.cs.helsinki.fi/exampleapp/main.js
    SERVER-->>BROWSER: main.js

    Note over BROWSER: Browser executes main.js and a request to obtain updated data is sent.

    BROWSER->>SERVER: HTTP GET https://studies.cs.helsinki.fi/exampleapp/data.json
    SERVER-->>BROWSER: JSON with updated notes

    Note over BROWSER: Browser renders the updated notes.
```