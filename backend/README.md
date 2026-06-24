# NEWHOME – Personal Relocation Operating System (Backend)

A complete production-ready FastAPI backend for the NEWHOME relocation platform.

## Tech Stack

- **Python 3.12+**
- **FastAPI** – Modern async web framework
- **SQLAlchemy** – ORM with SQLite
- **Pydantic** – Request/response validation
- **JWT** – Token-based authentication
- **bcrypt** – Password hashing
- **Swagger UI** – Auto-generated API docs

## Quick Start

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## API Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/me` | Get current user profile |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/overview` | Get relocation overview stats |

### Relocation Roadmap
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/roadmap/tasks` | List all tasks |
| POST | `/api/roadmap/tasks` | Create a task |
| PUT | `/api/roadmap/tasks/{id}` | Update a task |
| PATCH | `/api/roadmap/tasks/{id}/complete` | Toggle task completion |
| DELETE | `/api/roadmap/tasks/{id}` | Delete a task |

### Inventory
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/inventory` | List inventory items |
| POST | `/api/inventory` | Add inventory item |
| PUT | `/api/inventory/{id}` | Update item |
| DELETE | `/api/inventory/{id}` | Delete item |
| GET | `/api/inventory/stats` | Get inventory statistics |

### Neighborhood
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/neighborhood` | List all neighborhoods |
| POST | `/api/neighborhood/analyze` | Analyze compatible neighborhoods |

### Budget
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/budget` | List expenses |
| POST | `/api/budget` | Add expense |
| PUT | `/api/budget/{id}` | Update expense |
| DELETE | `/api/budget/{id}` | Delete expense |
| GET | `/api/budget/summary` | Get budget summary |

### Address Updates
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/address` | List address update tasks |
| POST | `/api/address` | Create address task |
| PUT | `/api/address/{id}` | Update task |
| PATCH | `/api/address/{id}/complete` | Toggle completion |
| DELETE | `/api/address/{id}` | Delete task |

### Community
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/community/posts` | List posts |
| POST | `/api/community/posts` | Create post |
| DELETE | `/api/community/posts/{id}` | Delete post |
| POST | `/api/community/posts/{id}/like` | Toggle like |
| POST | `/api/community/posts/{id}/comments` | Add comment |
| GET | `/api/community/posts/{id}/comments` | List comments |

### Services
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/services` | List services |
| GET | `/api/services/{id}` | Get service details |
| POST | `/api/services/book` | Book a service |

### Passport
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/passport` | Get passport |
| POST | `/api/passport` | Create passport |
| PUT | `/api/passport` | Update passport |

### File Upload
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload file (PDF/JPG/PNG) |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notifications` | List notifications |
| PATCH | `/api/notifications/{id}/read` | Mark as read |

### Settings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/settings` | Get settings |
| PUT | `/api/settings` | Update settings |

## Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL=sqlite:///./newhome.db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
UPLOAD_DIR=./uploads
DEBUG=True
```
