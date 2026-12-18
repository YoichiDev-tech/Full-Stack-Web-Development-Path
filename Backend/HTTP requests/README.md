# HTTP Requests with Express

This exercise introduces Express routes and shows how a server can respond to requests for different paths.

## Routes

| Method | Path | Response |
| --- | --- | --- |
| `GET` | `/` | Returns a greeting heading. |
| `GET` | `/about` | Returns an About heading and short paragraph. |
| `GET` | `/contact` | Returns a Contact heading. |

## Run

From this directory:

```bash
npm install
node mak.js
```

Open `http://localhost:3000/`, `http://localhost:3000/about`, or `http://localhost:3000/contact` in a browser. 
Stop the server with `Ctrl+C`.

## Request and response

Each `app.get(path, handler)` handles a GET request to that path. Express passes the request (`req`) 
and response (`res`) objects to the handler. `res.send()` sends the response back to the browser.

The commented `req.rawHeaders` line can be used to inspect the request headers. This project uses ES modules 
and lists Express in `package.json`.

## Related exercises

- [Middleware](../Middleware/README.md) covers middleware and form processing.
- [Postman](../Postman/README.md) demonstrates routes using POST, PUT, PATCH, and DELETE.
