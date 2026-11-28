# SR Dream API

A Node.js, Express, and MongoDB REST API powering Users, SR Jobs, Brandshop, SR Hostel, and Social Links, paired with a React + Vite documentation client served at `/`.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), `helmet`, `cors`, `dotenv`, `ejs`
- **Frontend (`client/`):** React 18, Vite, Tailwind CSS v4, React Router DOM
- **Deployment:** Vercel (`vercel.json`) for the API and GitHub Pages (`.github/workflows/deploy-pages.yml`) for the static client build

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)
- [Yarn](https://yarnpkg.com/)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/wapborhan/dream-api.git
cd dream-api
```

### 2. Install dependencies

```bash
# Install backend dependencies
yarn

# Install client dependencies
yarn --cwd client
```

### 3. Configure environment variables

Create a `.env` file in the project root with the following variables:

```env
PORT=5000
NODE_ENV=development

# Database
DB_NAME=dream_api
DATABASE_LOCAL=mongodb://localhost:27017
DATABASE_PROD=mongodb+srv://<username>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority
DATABASE_PROD_USERNAME=your_db_username
DATABASE_PROD_PASSWORD=your_db_password

# Allowed websites (up to 4 origins for /v1 API access)
CLIENT_1=https://api.wapborhan.com
CLIENT_2=https://code.wapborhan.com
CLIENT_3=https://your-third-site.com
CLIENT_4=http://localhost:3000

# API Key (send via x-api-key header or ?apiKey= query)
API_KEY=your_secret_api_key
```

> **Note:** When `NODE_ENV=development`, `DATABASE_LOCAL` is used. Otherwise, `DATABASE_PROD` is used with `<username>` and `<password>` replaced by `DATABASE_PROD_USERNAME` and `DATABASE_PROD_PASSWORD`.

### 4. Run the application

```bash
# Build the client bundle (served at /)
yarn build

# Run the server in development mode (with nodemon)
yarn dev

# Run the server in production mode
yarn start

# Run client dev server only (Vite HMR)
yarn client
```

## API Endpoints

All API routes are prefixed with `/v1`.

### Users (`/v1/users`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/v1/users` | Retrieve all users |
| `POST` | `/v1/users` | Create a new user |
| `GET` | `/v1/users/email/:email` | Retrieve a single user by `email` |
| `GET` | `/v1/users/admin/:email` | Check user `admin` and `subscription` status |
| `PATCH` | `/v1/users/admin/:id` | Promote a user to `admin` |
| `GET` | `/v1/users/:username` | Retrieve a single user by `username` |
| `PUT` | `/v1/users/:username` | Update user profile fields (`name`, `photoUrl`, `photo`, `companyName`, `address`, `bio`, `socialLinks`, `badge`, `role`, `subscription`) |

### SR Jobs (`/v1/srjobs`)

#### Jobs

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/v1/srjobs/jobs` | Retrieve all jobs |
| `POST` | `/v1/srjobs/jobs` | Create a new job |
| `GET` | `/v1/srjobs/jobs/:id` | Retrieve a single job by ID |
| `PUT` | `/v1/srjobs/jobs/:id` | Update a job by ID |
| `DELETE` | `/v1/srjobs/jobs/:id` | Delete a job by ID |
| `GET` | `/v1/srjobs/jobs/company/:compId` | Retrieve jobs for a specific company |
| `GET` | `/v1/srjobs/my-jobs` | Retrieve jobs posted by a user (`?email=...`) |

#### Bookmarks

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/v1/srjobs/bookmarks` | Retrieve all bookmarks |
| `POST` | `/v1/srjobs/bookmarks` | Create a bookmark |
| `DELETE` | `/v1/srjobs/bookmarks/:jobId` | Remove a bookmark by `jobId` |

#### Job Applications

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/v1/srjobs/applications` | Retrieve all job applications |
| `POST` | `/v1/srjobs/applications` | Submit a job application |

#### Companies

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/v1/srjobs/companies` | Retrieve all companies |
| `POST` | `/v1/srjobs/companies` | Create a new company |
| `GET` | `/v1/srjobs/companies/:id` | Retrieve a single company by ID |
| `PUT` | `/v1/srjobs/companies/:id` | Update a company by ID |
| `DELETE` | `/v1/srjobs/companies/:id` | Delete a company by ID |

### Brandshop (`/v1/brandshop`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/v1/brandshop/products` | Retrieve all products |
| `POST` | `/v1/brandshop/products` | Create a new product |
| `GET` | `/v1/brandshop/products/:id` | Retrieve a single product by ID (also `/product/:id`) |
| `PUT` | `/v1/brandshop/products/:id` | Update a product by ID (also `/product/:id`) |
| `GET` | `/v1/brandshop/brands` | Retrieve all brands |
| `GET` | `/v1/brandshop/brands/:name` | Retrieve products for a specific brand |
| `GET` | `/v1/brandshop/cart` | Retrieve all cart items |
| `POST` | `/v1/brandshop/cart` | Add an item to the cart |
| `DELETE` | `/v1/brandshop/cart/:id` | Remove an item from the cart by ID |

### SR Hostel (`/v1/srhostel`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/v1/srhostel/menu` | Retrieve all menu items |
| `POST` | `/v1/srhostel/menu` | Create a new menu item |
| `GET` | `/v1/srhostel/menu/:id` | Retrieve a single menu item by ID |
| `PATCH` | `/v1/srhostel/menu/:id` | Update a menu item by ID |
| `DELETE` | `/v1/srhostel/menu/:id` | Delete a menu item by ID |
| `GET` | `/v1/srhostel/upcoming` | Retrieve all upcoming meals |
| `POST` | `/v1/srhostel/upcoming` | Create an upcoming meal |
| `GET` | `/v1/srhostel/reqmeals` | Retrieve requested meals (optional `?email=...`) |
| `POST` | `/v1/srhostel/reqmeals` | Create a meal request |
| `PATCH` | `/v1/srhostel/reqmeals/:id` | Update a requested meal status by ID |
| `GET` | `/v1/srhostel/servmeals` | Retrieve all served/requested meals |
| `GET` | `/v1/srhostel/pricing/:path` | Retrieve hostel pricing plan by `path` |
| `POST` | `/v1/srhostel/payment-intent` | Create a Stripe payment intent (`STRIPE_SECRET_KEY` required) |
| `POST` | `/v1/srhostel/payments` | Update user subscription after payment |
| `GET` | `/v1/srhostel/user` | Retrieve all hostel users |
| `POST` | `/v1/srhostel/user` | Create a hostel user |
| `GET` | `/v1/srhostel/user/:email` | Retrieve a hostel user by email |
| `GET` | `/v1/srhostel/user/admin/:email` | Check user admin & subscription status |
| `PATCH` | `/v1/srhostel/users/admin/:id` | Promote a user to admin |

### Social Links (`/v1/sociallinks`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/v1/sociallinks/users` | Retrieve all users |
| `POST` | `/v1/sociallinks/users` | Create a new user |
| `GET` | `/v1/sociallinks/user/:username` | Retrieve a single user by `username` |
| `PUT` | `/v1/sociallinks/user/:username` | Update user profile (`links`, `bio`, `address`, etc.) |
| `GET` | `/v1/sociallinks/liked/:username` | Get profile likes for a user |
| `POST` | `/v1/sociallinks/liked/:username` | Add a profile like (`{ liker }`) |
| `GET` | `/v1/sociallinks/views/:username` | Get profile views for a user |
| `POST` | `/v1/sociallinks/views/:username` | Record a profile view (`{ viewer }`) |
| `GET` | `/v1/sociallinks/ranks` | Get top 10 ranked users by likes and views |

## Project Structure

```text
dream-api/
├── client/                  # React + Vite frontend
│   ├── html/                # Static build output deployed to GitHub Pages
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── layout/
│   │   ├── pages/
│   │   └── routes/
│   └── package.json
├── src/                     # Express API source
│   ├── controllers/         # Route handlers (users, srjobs/*, brandshop/*, srhostel/*, sociallinks/*)
│   ├── db/                  # MongoDB connection setup
│   ├── middlewares/         # CORS, JSON/cookie parsing, async wrapper
│   ├── models/              # Mongoose schemas (Users, srjobs/*, brandshop/*, srhostel/*)
│   ├── public/              # Static assets & EJS error view
│   ├── routes/              # Express routers (/v1/users, /v1/srjobs, /v1/brandshop, /v1/srhostel, /v1/sociallinks)
│   ├── utils/               # Global error handler
│   └── app.js               # Express app configuration
├── index.js                 # HTTP server entry point
├── vercel.json              # Vercel deployment configuration
└── package.json
```

## License

This project is licensed under the [MIT License](LICENSE) — Copyright (c) 2024 Borhan Uddin.
