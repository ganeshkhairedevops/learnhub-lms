from pydantic import BaseModel, ConfigDict, Field

class CourseCreate(BaseModel):
    title: str = Field(min_length=3, max_length=160)
    description: str = Field(default="", max_length=5000)
    instructor: str = Field(default="LearnHub Instructor", max_length=120)

class CourseRead(CourseCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int
