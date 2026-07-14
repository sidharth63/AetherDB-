from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "AetherDB"
    APP_VERSION: str = "1.0.0"

    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    DATABASE_URL: str = "sqlite:///./aether.db"

    # OpenRouter Configuration
    OPENROUTER_API_KEY: str
    OPENROUTER_MODEL: str = "deepseek/deepseek-chat-v3-0324:free"

    class Config:
        env_file = ".env"


settings = Settings()