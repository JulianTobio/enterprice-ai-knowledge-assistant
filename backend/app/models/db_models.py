from app.db.database import Base
from sqlalchemy import Column, Integer, String, TIMESTAMP, text

class FileMetadata(Base):
    __tablename__ = "file_metadata"

    id = Column(Integer,primary_key=True,nullable=False)
    file_name = Column(String,nullable=False)
    path = Column(String,nullable=False)
    status = Column(String,nullable=False)
    error = Column(String,nullable=True)
    created_at = Column(TIMESTAMP(timezone=True), server_default=text('now()'))
    processed_at = Column(TIMESTAMP(timezone=True), nullable=True)

class Account(Base):
    __tablename__ = "accounts"

    id = Column(Integer,primary_key=True,nullable=False)
    mail = Column(String(255),nullable=False,unique=True)
    password_hash = Column(String(255),nullable=False)
    name = Column(String(55),nullable=False)
    lastname = Column(String(55),nullable=False)
    image = Column(String(255),nullable=True)
    created_at = Column(TIMESTAMP(timezone=True), server_default=text('now()'))

class Role(Base):
    __tablename__ = "roles"

    id = Column(Integer,primary_key=True,nullable=False)
    name = Column(String(55),nullable=False,unique=True)

class UserRole(Base):
    __tablename__ = "user_roles"

    user_id = Column(Integer,primary_key=True,nullable=False)
    role_id = Column(Integer,primary_key=True,nullable=False)