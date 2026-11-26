# Cartify

Cartify is a React-based ecommerce administration interface. It provides an admin login screen and pages for browsing products, filtering by category, adding and deleting products, and managing user records.

> **Development/demo project:** The frontend uses a local JSON Server API. Authentication and user data handling are not production-ready; see [Security and limitations](#security-and-limitations).

## Features

- Admin and user login views on the landing page
- Admin dashboard with links to the product area
- Product listing with category filters
- Product detail view and product deletion
- Add-product form
- User list, add-user form, and user deletion
- Responsive layouts for desktop, tablet, and mobile
- Toast notifications for user feedback

## Technology

- React 19
- React Router
- Vite
- Axios
- Material UI icons
- React Toastify
- JSON Server for local mock API data

## Requirements

- Node.js supported by Vite 8 (Node.js `20.19+` or `22.12+`)
- npm
- A terminal

Check your installed versions:

```bash
node --version
npm --version
```

## Installation and local development

1. Clone the repository and enter the project directory:

   ```bash
   git clone <repository-url>
   cd cartify
   ```

2. Install the frontend dependencies:

   ```bash
   npm install
   ```

3. Start the local API in a separate terminal. The project expects JSON Server on port `4000`, using `src/jsondata/appdata.json` as its database:

   ```bash
   npx json-server --watch src/jsondata/appdata.json --port 4000
   ```

   JSON Server is not currently listed in `package.json`. If `npx` cannot find it, add it as a development dependency:

   ```bash
   npm install --save-dev json-server
   ```

4. Start the Vite development server in another terminal:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (normally `http://localhost:5173`).

Keep both the API and frontend servers running while using the app. The frontend currently sends requests directly to `http://localhost:4000`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Preview the production bundle locally |
| `npm run lint` | Run ESLint across the project |

## Application routes

| Route | Page |
| --- | --- |
| `/` | Landing page with Admin and User login views |
| `/adminportal/` | Admin dashboard |
| `/adminportal/products` | Product listing and category filters |
| `/adminportal/addproducts` | Add a product |
| `/adminportal/viewmore/:id` | View or delete a product |
| `/adminportal/users` | User list and delete actions |
| `/adminportal/addusers` | Add a user |
| `/forget` | Forgot-password placeholder |
| Any unmatched route | Not-found page |

## Local API

The app expects a JSON Server API at `http://localhost:4000`.

| Method | Endpoint | Used for |
| --- | --- | --- |
| `GET` | `/products` | Load products |
| `GET` | `/products/:id` | Load product details |
| `POST` | `/products` | Add a product |
| `DELETE` | `/products/:id` | Delete a product |
| `GET` | `/users` | Load users |
| `POST` | `/users` | Add a user |
| `DELETE` | `/users/:id` | Delete a user |

The database file is `src/jsondata/appdata.json`. JSON Server exposes each top-level array as a collection endpoint. The app uses these fields:

- **Product:** `id`, `title`, `price`, `description`, `category`, `image`, and `rating` (`rate` and `count`)
- **User:** `id`, `firstname`, `surname`, `phone`, `email`, `password`, `dob`, and `place`

When adapting the data, keep the collection names (`products` and `users`) and field names consistent with the forms and components.
Before publishing the repository, replace any real user records in this file with synthetic demo data. Never commit personal information or real passwords.

## Project structure

```text
cartify/
├── public/                 # Static public assets
├── src/
│   ├── assets/images/      # Images used by the app
│   ├── components/
│   │   ├── Admin/          # Admin portal, login, product/user forms and list
│   │   ├── User/           # Navbar and user login view
│   │   ├── Home.jsx        # Admin dashboard
│   │   ├── Landingpage.jsx # Login landing page
│   │   ├── Product.jsx     # Product listing and category filtering
│   │   └── Pagenotfound.jsx
│   ├── jsondata/
│   │   └── appdata.json    # Local JSON Server data
│   ├── pages/
│   │   ├── ForgotPassword.jsx
│   │   └── ViewMore.jsx
│   ├── App.css             # App-wide and page-specific styles
│   ├── App.jsx             # Top-level routes
│   └── main.jsx            # React entry point and providers
├── index.html
├── package.json
└── vite.config.js
```

## Styling

Page styling is in `src/App.css`. The existing class names are used for page-specific layouts and color palettes. Update those selectors to customize the appearance without changing the React component structure.

## Security and limitations

- The admin login is currently implemented in the frontend and is not server-side authentication. Do not treat it as access control or publish real credentials.
- The User login and forgot-password page are placeholders and are not connected to an authentication API.
- JSON Server is intended for local development, not as a production backend.
- User records include passwords in the local JSON data model. Do not store real passwords or personal information there or commit them to a public repository. Production authentication should use a secure backend and properly hashed passwords.
- The API URL is hard-coded to `http://localhost:4000`; configure a production API before deployment.
- The product list uses a fixed category list, and its displayed price applies a fixed conversion multiplier. Update these behaviors before using the app for real commerce.

## Troubleshooting

### Products or users do not load

- Confirm JSON Server is running on port `4000`.
- Open `http://localhost:4000/products` or `http://localhost:4000/users` directly to check the API.
- Confirm `src/jsondata/appdata.json` is valid JSON and includes the expected collections.

### The frontend cannot reach the API

- Start the API and Vite in separate terminals.
- Check that the API is using port `4000`; the current frontend URL is hard-coded.
- Check the browser console and terminal output for request or JSON parsing errors.

### Dependency or Node.js errors

- Use a Node.js version supported by Vite 8.
- Remove and reinstall dependencies only if the install is incomplete: `npm install`.

## License

No license is currently specified in this repository.