"""
SK Technology - FastAPI Backend
Deployed as Vercel Serverless Functions
"""

import sys
import os

# Add the backend app to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'backend'))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine, Base
from app.routers import auth, products, orders, users, payments, currency

# Create all database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="SK Technology API",
    description="Custom Jacket Marketplace API",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(products.router)
app.include_router(orders.router)
app.include_router(users.router)
app.include_router(payments.router)
app.include_router(currency.router)

# Health check endpoint
@app.get("/health")
def health_check():
    """Health check endpoint for monitoring"""
    return {
        "status": "healthy",
        "service": "SK Technology API",
        "version": "1.0.0"
    }

# Root endpoint
@app.get("/")
def read_root():
    """Root endpoint"""
    return {
        "message": "SK Technology Custom Jacket API",
        "docs": "/docs",
        "version": "1.0.0"
    }

# Export the app for Vercel
# This is the entry point for Vercel serverless functions
handler = app
