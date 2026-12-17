# mustafas.world

A personal log for projects, builds, and things learned. Built with Next.js.

## Run it

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add a note

Edit `content/entries.ts`. Copy an existing object and change it:

- `kind` is `"flip"`, `"hustle"`, `"project"`, `"build"`, or `"learned"`
- `slug` is unique, lowercase, and hyphenated (`my-synth`)
- `date` is `YYYY-MM-DD`
- `body` is a list of paragraphs (`p`), headings (`h2`), lists (`ul`), and quotes (`quote`)

Save the file. The note shows up on the home page, in its section, and at its own URL.

The three starter notes are real pages about this site. Edit them or delete them when you have your own.

## Likes

Every note has a like button. One like per browser. The count is shared and saved in `data/likes.json`. Clicking again removes your like.

That file is local to the machine running the server. `npm run dev` and `npm start` both keep it. A serverless host such as Vercel does not keep a writable disk, so likes would reset there until the store is swapped for a database.

## Comments

Each note has an anonymous comment form. The name is optional. A blank name is stored as Anonymous. Comments are saved in `data/comments.json`, on the same machine as likes.
