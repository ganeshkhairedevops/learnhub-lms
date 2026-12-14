from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column
from .db import Base

class Course(Base):
    __tablename__ = "courses"
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(160), nullable=False)
    description: Mapped[str] = mapped_column(Text, default="")
    instructor: Mapped[str] = mapped_column(String(120), default="LearnHub Instructor")
