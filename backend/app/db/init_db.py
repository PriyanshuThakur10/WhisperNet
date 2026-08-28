from app.db.database import engine
from app.models.base import Base

# Import all models
from app.models.user import User
from app.models.workspace import Workspace
from app.models.member import Member
from app.models.channel import Channel
from app.models.message import Message
from app.models.payment import Payment


def create_tables():
    Base.metadata.create_all(bind=engine)