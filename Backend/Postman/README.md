# Testing HTTP Methods with Postman

This exercise uses a small Express server to practise sending different HTTP methods with Postman 
and seeing the status codes returned by the server.

## Routes

| Method | Path | Response |
| --- | --- | --- |
| `GET` | `/` | HTML Home Page with status `200`. |
| `POST` | `/register` | Empty response with status `201 Created`. |
| `PUT` | `/users/Cole` | Empty response with status `200 OK`. |
| `PATCH` | `/users/Cole` | Empty response with status `200 OK`. |
| `DELETE` | `/users/Cole` | Empty response with status `204 No Content`. |

These routes are for practising requests and responses. They do not save or change user data. 
The update and delete routes use the fixed path `/users/Cole`.

## Run

From this directory:

```bash
npm install
node mak.js
```

The server listens on `http://localhost:3000`. In Postman, create requests using the methods and paths above. 
For example, send a `POST` request to `http://localhost:3000/register`. Stop the server with `Ctrl+C` when finished.

## Concepts

- `GET` requests a page or resource.
- `POST` is often used to submit data or create a resource.
- `PUT` is often used to replace a resource, while `PATCH` updates part of it.
- `DELETE` requests that a resource be removed.
- `res.sendStatus()` returns a status code. A `204` response has no body.

This example focuses on HTTP methods and status codes. It does not yet include request body parsing, validation, 
authentication or a database.
