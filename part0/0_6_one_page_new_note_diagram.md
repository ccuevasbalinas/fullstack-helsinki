
```mermaid
sequenceDiagram
    participant BROWSER
    participant SERVER

    Note over BROWSER: User writes a new note.
    Note over BROWSER: User presses the Save button.

    Note over BROWSER: Browser creates a new note object with the content and current date.

    Note over BROWSER: Browser adds the new note to the page locally.

    BROWSER->>SERVER: HTTP POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa

    Note over SERVER: Server receives the note as JSON and saves it.

    SERVER-->>BROWSER: HTTP 201 Created

    Note over BROWSER: Browser stays on the same page. No redirect and no full reload are needed.
```