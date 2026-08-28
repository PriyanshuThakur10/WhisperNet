from pydantic import BaseModel, ConfigDict, EmailStr
from uuid import UUID


class UserSignUp(BaseModel):
    email: EmailStr
    username: str
    password: str


class UserSignIn(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: UUID
    email: EmailStr
    username: str
    avatar: str | None = None
    is_verified: bool

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    token: str
    user: UserResponse