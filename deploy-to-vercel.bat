@echo off
REM SK Technology Clothes Store - Vercel Deployment Script
REM This script automates deployment to Vercel

echo.
echo ========================================
echo SK Technology - Vercel Deployment
echo ========================================
echo.

REM Check if Vercel CLI is installed
where vercel >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Vercel CLI not found!
    echo Please install it first: npm install -g vercel
    pause
    exit /b 1
)

echo [1/4] Building project...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Build failed!
    pause
    exit /b 1
)
echo [✓] Build successful!
echo.

echo [2/4] Pushing to Vercel...
call vercel --prod
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Deployment failed!
    pause
    exit /b 1
)
echo [✓] Deployment successful!
echo.

echo [3/4] Getting deployment URL...
for /f "tokens=*" %%i in ('vercel ls --json 2^>nul ^| findstr url') do set URL=%%i
echo.

echo ========================================
echo ✅ DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo Your site is now live!
echo Visit: https://vercel.com/dashboard to manage your deployment
echo.
pause
