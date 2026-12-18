# Express Middleware

These exercises show how middleware is used in an Express application. 
Middleware runs while a request is being handled. It can inspect the request, do some work, 
send a response or call `next()` to continue to the next function.

## Examples

| File | What it covers |
| --- | --- |
| `mak_1.js` | Uses Morgan's `tiny` format to log incoming requests, then responds to `GET /`. |
| `mak_2.js` | Defines a custom logger that prints the request method and URL, then calls `next()`. |
| `mak_3.js` | Parses URL-encoded form bodies, serves `public/index.html`, and logs submitted form data. The `/submit` handler currently does not send a response, so the browser waits after submission. |
| `mak_4.js` | Parses the form, creates a band name from the street and pet fields in middleware, and returns it from `POST /submit`. |

## Running an example

From this directory, install the dependencies, then run one example at a time:

```bash
npm install
node mak_1.js
```

To try another example, replace `mak_1.js` with `mak_2.js`, `mak_3.js`, or `mak_4.js`. 
Each one uses `http://localhost:3000`, so stop the current server with `Ctrl+C` before starting another.

For `mak_1.js` and `mak_2.js`, open `http://localhost:3000/` to see the response and check the terminal logs. 
For `mak_3.js` and `mak_4.js`, open the same address to use the form in `public/index.html`.

## Middleware order

Middleware is registered with `app.use()` and runs in the order it is added. In the form examples, 
the URL-encoded body parser runs first so the submitted fields are available on `req.body`. In `mak_4.js`, 
`bandNameGenerator` reads the `street` and `pet` fields, then calls `next()` so the route can send a response.

In `mak_4.js`, the two fields are joined without a space and saved in a variable outside the request handler. 
This keeps the example simple, but in a larger application I would keep request-specific data with the request instead.

## Dependencies

The examples use ES module imports. `package.json` lists Express, Morgan and Body Parser. 
`mak_3.js` and `mak_4.js` use Body Parser to read data submitted through the HTML form.
