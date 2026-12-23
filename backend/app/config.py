from pydantic_settings import BaseSettings
from typing import List
import os


class Settings(BaseSettings):
    # Use SQLite for local development, MySQL for production
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./suedo.db")
    SECRET_KEY: str = "suedo_atelier_super_secret_jwt_key_2026_luxury_craft"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440
    ALLOWED_ORIGINS: str = "http://localhost:5173,http://localhost:3000,https://jacket-store-blue.vercel.app"
    ENVIRONMENT: str = "development"

    # Company Contact Information
    COMPANY_EMAIL: str = "sktechnologiesco@gmail.com"
    COMPANY_PHONE: str = "+91 9163112121"
    COMPANY_ADDRESS: str = "C2/3F, BG Block, ONE Rajarhat, Newtown, West Bengal 700156"

    # Razorpay Credentials (for India UPI / RuPay / NetBanking)
    RAZORPAY_KEY_ID: str = ""
    RAZORPAY_KEY_SECRET: str = ""

    # Stripe Credentials (for Global Cards / Apple Pay / Google Pay)
    STRIPE_SECRET_KEY: str = ""
    STRIPE_PUBLISHABLE_KEY: str = ""
    STRIPE_WEBHOOK_SECRET: str = ""

    @property
    def cors_origins(self) -> List[str]:
        return [origin.strip() for origin in self.ALLOWED_ORIGINS.split(",") if origin.strip()]

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
