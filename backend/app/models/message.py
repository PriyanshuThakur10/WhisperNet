import uuid

from sqlalchemy import ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel


class Channel(BaseModel):
    __tablename__ = "channels"

    name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    workspace_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("workspaces.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    sender: Mapped["User"] = relationship(
        back_populates="messages",
    )

    channel: Mapped["Channel"] = relationship(
        back_populates="messages",
    )

    workspace: Mapped["Workspace"] = relationship(
        back_populates="messages",
    )