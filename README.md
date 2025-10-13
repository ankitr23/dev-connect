# dev-connect

 A small "tinder for devs" prototype — lightweight Express server and starter project for matching developers.

 ## What this is

 This repository contains the server-side starter for `dev-connect`. It uses Express and is intended as a minimal prototype / learning project.

 ## Prerequisites

 - Node.js (recommend v14 or newer)
 - Yarn or npm (Yarn is used by the project scripts)

 ## Install

 From the project root, install dependencies with either Yarn or npm:

 ```powershell
 # using yarn (preferred for the provided scripts)
 yarn install

 # or using npm
 npm install
 ```

 ## Run

 The project defines a `server` script in `package.json` which delegates to `yarn run nodemon`.

 Try one of the following from the project root:

 ```powershell
 # with yarn (recommended)
 yarn server

 # with npm
 npm run server
 ```

 If the `server` script doesn't start (it currently runs `yarn run nodemon` with no explicit entry file), run nodemon directly and point it at the main file:

 ```powershell
 # with npx (works without a global install)
 npx nodemon src/app.js

 # or with yarn
 yarn nodemon src/app.js
 ```

 Note: the package's `main` field is `index.js`, but this project places the runnable server in `src/app.js`. Running nodemon with the explicit path avoids confusion.

 ## Project structure

 - `package.json` - project metadata and scripts
 - `src/` - source files
   - `app.js` - Express application entry (current working file)

 ## Contributing

 Contributions are welcome. Open an issue or submit a pull request with a clear description of the change. Small, focused commits and a short description help speed reviews.

 Suggested improvements:
 - Add a proper start script that points to `src/app.js` (for example: `"start": "node src/app.js"`) and a `dev` script that runs nodemon with the file.
 - Add tests and CI configuration.

 ## Troubleshooting

 - If `yarn server` fails with "missing script" or similar, run nodemon directly as shown above.
 - If ports are already in use, check your environment or change the port in `src/app.js`.

 ## License

 MIT