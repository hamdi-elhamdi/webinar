# Skill: Authentication

## Purpose
Implement secure JWT-based authentication in FastAPI for protected admin routes.

## Stack
- FastAPI
- python-jose (JWT encoding/decoding)
- passlib (password hashing)
- OAuth2PasswordBearer

---

## Dependencies
```
pip install python-jose[cryptography] passlib[bcrypt]
```

---

## Config
```python
# core/config.py
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    SECRET_KEY: str          # Long random string — load from .env
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

settings = Settings()
```

---

## Password Hashing
```python
# core/security.py
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(plain: str) -> str:
    return pwd_context.hash(plain)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)
```

---

## Token Creation & Decoding
```python
# core/security.py (continued)
from datetime import datetime, timedelta, timezone
from jose import JWTError, jwt
from core.config import settings

def create_access_token(subject: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )
    return jwt.encode(
        {"sub": subject, "exp": expire},
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM,
    )

def decode_access_token(token: str) -> str:
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        subject: str = payload.get("sub")
        if subject is None:
            raise ValueError("Invalid token payload")
        return subject
    except JWTError:
        raise ValueError("Token is invalid or expired")
```

---

## Auth Dependency
```python
# api/v1/dependencies.py
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from core.security import decode_access_token

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/token")

async def get_current_user(token: str = Depends(oauth2_scheme)) -> str:
    try:
        return decode_access_token(token)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
```

---

## Login Route
```python
# api/v1/routes/auth.py
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from core.security import verify_password, create_access_token
from services.user_service import get_user_by_email

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/token")
async def login(form: OAuth2PasswordRequestForm = Depends()):
    user = await get_user_by_email(form.username)
    if not user or not verify_password(form.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )
    return {
        "access_token": create_access_token(subject=user.email),
        "token_type": "bearer",
    }
```

---

## Protecting a Route
```python
@router.get("/admin/demos", dependencies=[Depends(get_current_user)])
async def list_demos(db: AsyncSession = Depends(get_db)):
    return await get_all_demos(db)
```

---

## Checklist
- [ ] `SECRET_KEY` loaded from environment variable, never hardcoded
- [ ] Passwords hashed with bcrypt — never stored in plain text
- [ ] Token expiry set appropriately
- [ ] `get_current_user` dependency applied to all protected routes
- [ ] 401 errors returned with `WWW-Authenticate` header
