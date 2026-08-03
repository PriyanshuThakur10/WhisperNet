from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    PORT: int = 8000
    NODE_ENV: str = "development"

    DATABASE_URL: str

    JWT_SECRET: str
    JWT_EXPIRY: str = "1d"

    MAIL_ID: str | None = None
    MAIL_PASSWORD: str | None = None

    REDIS_HOST: str = "localhost"
    REDIS_PORT: int = 6379

    APP_LINK: str = "http://localhost:3000"

    ENABLE_EMAIL_VERIFICATION: bool = False

    AWS_REGION: str | None = None
    AWS_ACCESS_KEY_ID: str | None = None
    AWS_SECRET_ACCESS_KEY: str | None = None
    AWS_BUCKET_NAME: str | None = None

    RAZORPAY_KEY_ID: str | None = None
    RAZORPAY_KEY_SECRET: str | None = None

    CURRENCY: str = "INR"
    RECEIPT_SECRET: str = "receipt_1103"

    model_config = SettingsConfigDict(
        env_file=".env",
        case_sensitive=True
    )


settings = Settings()