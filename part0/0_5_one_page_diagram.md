
```mermaid
sequenceDiagram
    participant BROWSER
    participant SERVER

    Note over BROWSER: User goes to SPA.

    BROWSER->>SERVER: HTTP GET https://studies.cs.helsinki.fi/exampleapp/spa
    SERVER-->>BROWSER: HTML document

    BROWSER->>SERVER: HTTP GET https://studies.cs.helsinki.fi/exampleapp/main.css
    SERVER-->>BROWSER: main.css

    BROWSER->>SERVER: HTTP GET https://studies.cs.helsinki.fi/exampleapp/spa.js
    SERVER-->>BROWSER: spa.js

    Note over BROWSER: Browser executes spa.js and requests the notes data.

    BROWSER->>SERVER: HTTP GET https://studies.cs.helsinki.fi/exampleapp/data.json
    SERVER-->>BROWSER: JSON with all notes

    Note over BROWSER: Browser renders the notes on the page.
```