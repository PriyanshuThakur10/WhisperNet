# WhisperNet

WhisperNet is a workspace-based collaboration app with a React frontend and a FastAPI backend. The intended product includes user authentication, workspaces, channels, real-time messaging, image uploads, and Razorpay payments.

## Project Status

The repository currently contains:

- A Vite + React frontend with landing, authentication, workspace, channel, join, and payment views.
- A FastAPI backend with PostgreSQL/SQLAlchemy models for users, workspaces, members, channels, messages, and payments.
- Implemented backend routes for user signup and signin.
- Frontend clients for workspace, channel/message, S3, payment, and Socket.IO features.

The backend router currently registers only the user routes under `/api/v1`. The additional frontend integrations and the empty `Backend/app/websockets` directory indicate functionality that still needs a corresponding backend implementation or external service.

## Repository Layout

```text
.
├── Backend/       FastAPI application, SQLAlchemy models, and database setup
├── Frontend/      Vite React application
├── database.sql   PostgreSQL schema and example queries
├── netlify.toml   Netlify build configuration for the frontend
└── README.md
```

## Prerequisites

- Python 3.13 or newer
- Node.js and npm
- PostgreSQL
- Optional for planned integrations: Redis, AWS S3, and Razorpay credentials

## Backend Setup

1. Create a PostgreSQL database and note its connection URL.
2. Create `Backend/.env` with the required settings:

```env
DATABASE_URL=postgresql+psycopg://postgres:password@localhost:5432/whispernet
JWT_SECRET=replace-with-a-long-random-secret

# Optional settings
PORT=8000
NODE_ENV=development
APP_LINK=http://localhost:5173
ENABLE_EMAIL_VERIFICATION=false
REDIS_HOST=localhost
REDIS_PORT=6379
AWS_REGION=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_BUCKET_NAME=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
CURRENCY=INR
RECEIPT_SECRET=replace-with-a-secret
```

3. Install the Python dependencies and start the API:

```powershell
cd Backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -e .
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. FastAPI's interactive documentation is available at `http://localhost:8000/docs`.

On startup, the application imports the SQLAlchemy models and creates missing tables with `Base.metadata.create_all`. The checked-in `database.sql` is useful for inspecting the intended schema and sample queries.

## Frontend Setup

Create `Frontend/.env.local`:

```env
VITE_BACKEND_API_URL=http://localhost:8000/api/v1
VITE_BACKEND_SOCKET_URL=http://localhost:8000
VITE_RAZORPAY_KEY_ID=
```

Install dependencies and start Vite:

```powershell
cd Frontend
npm install
npm run dev
```

Open `http://localhost:5173` in a browser. Available npm scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

The backend CORS configuration currently allows `http://localhost:5173`.

## Implemented API

The current FastAPI application exposes:

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Health response |
| `POST` | `/api/v1/users/signup` | Register a user |
| `POST` | `/api/v1/users/signin` | Authenticate a user and return a JWT |

Signup expects `email`, `username`, and `password`. Signin expects `email` and `password`. Protected frontend requests send the JWT in the `x-access-token` header.

## Frontend Routes

| Route | Access |
| --- | --- |
| `/` | Public landing page |
| `/auth/signup` | Public registration |
| `/auth/signin` | Public login |
| `/home` | Authenticated home |
| `/workspaces/:workspaceId` | Authenticated workspace |
| `/workspaces/:workspaceId/channels/:channelId` | Authenticated channel |
| `/workspaces/join/:workspaceId` | Workspace join page |
| `/makepayment` | Authenticated payment page |

## Deployment

`netlify.toml` configures Netlify to use `Frontend` as the base directory, run `npm run build`, and publish `dist`. Set the `VITE_*` variables in the hosting provider before building. The backend must be deployed separately and its CORS configuration updated for the deployed frontend origin.

## Development Notes

- Do not commit `.env`, `.env.local`, database passwords, JWT secrets, AWS credentials, or Razorpay secrets.
- Use a strong, unique `JWT_SECRET` and `RECEIPT_SECRET` outside local development.
- If enabling email verification, configure `MAIL_ID` and `MAIL_PASSWORD` and implement or verify the email delivery flow.
- The frontend references `/workspaces`, `/channels`, `/messages`, `/payments`, and Socket.IO events, but these routes/events are not currently registered by `Backend/app/api/router.py` or `Backend/app/main.py`.
