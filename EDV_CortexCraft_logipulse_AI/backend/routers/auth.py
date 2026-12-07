"""
Auth Router — LogiPulse AI (stub).

Provides a basic username/password check against db.json users.
Ready for JWT token generation once python-jose is wired in.

POST /auth/login   → Validate credentials, return token stub
GET  /auth/me      → Returns current user info (stub)
"""

from fastapi import APIRouter, HTTPException

from schemas.request_schemas  import LoginRequest
from schemas.response_schemas import TokenResponse, MessageResponse
from database.database        import get_user

router = APIRouter()


@router.post(
    "/login",
    response_model=TokenResponse,
    summary="Login with username and password",
)
def login(req: LoginRequest) -> TokenResponse:
    """
    Validate credentials against the local user store.

    In production: issue a signed JWT here.
    For the hackathon: returns a placeholder token string.
    """
    user = get_user(req.username)

    if not user or user.get("password") != req.password:
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password.",
        )

    # TODO: replace with real JWT signing (python-jose / authlib)
    token = f"mock-token-{req.username}-logipulse2026"

    return TokenResponse(
        access_token=token,
        token_type="bearer",
        message=f"Welcome back, {req.username}!",
    )


@router.get(
    "/me",
    response_model=MessageResponse,
    summary="Stub: return current user info",
)
def me() -> MessageResponse:
    """Placeholder — returns static info until JWT middleware is added."""
    return MessageResponse(
        message="Auth middleware not yet enabled. Integrate JWT to use this endpoint.",
        status="stub",
    )
