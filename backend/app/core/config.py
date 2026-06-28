from pydantic_settings import BaseSettings, SettingsConfigDict # pyright: ignore[reportMissingImports]


class Settings(BaseSettings):
    APP_NAME: str = "AetherDB"
    APP_VERSION: str = "1.0.0"

    DATABASE_URL: str = "sqlite:///./aether.db"
    OPENAI_API_KEY: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )


settings = Settings()