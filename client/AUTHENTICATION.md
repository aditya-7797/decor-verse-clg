# Authentication Features

This document describes the authentication features added to the DecorVerse application.

## Features Implemented

### 1. Navigation Bar Authentication
- **Signup/Login Buttons**: Added to both desktop and mobile navigation
- **Profile Button**: Shows when user is logged in
- **Responsive Design**: Buttons adapt to screen size (icons only on smaller screens, text + icons on larger screens)
- **State Management**: Automatically detects authentication state from localStorage

### 2. Authentication Modals
- **Signup Modal**: Complete signup form with validation
- **Login Modal**: Simple login form with forgot password link
- **Forgot Password Modal**: Email-based password reset functionality
- **Profile Modal**: User profile information and logout functionality
- **Modal Toggle**: Easy switching between signup, login, and forgot password forms

### 3. Form Features
- **Password Visibility Toggle**: Eye icons to show/hide passwords
- **Form Validation**: Client-side validation for required fields and password matching
- **Loading States**: Visual feedback during API calls
- **Error Handling**: Toast notifications for success/error messages

## API Integration

The authentication system integrates with the backend API endpoints:

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `POST /api/auth/forgot-password` - Password reset email
- `POST /api/auth/reset-password` - Password reset with token

## State Management

Authentication state is managed using:
- **localStorage**: Stores JWT token and user data
- **React State**: Manages modal visibility and form data
- **Auto-refresh**: Page refreshes after successful auth to update UI state

## Responsive Design

- **Desktop**: Full buttons with text and icons
- **Mobile**: Icons only in main nav, full buttons in mobile menu
- **Tablet**: Adaptive sizing based on screen width

## Usage

1. **Signup**: Click "Sign Up" button → Fill form → Account created
2. **Login**: Click "Login" button → Enter credentials → Logged in
3. **Forgot Password**: Click "Forgot your password?" → Enter email → Check email for reset link
4. **Profile**: Click profile button → View account info → Logout option
5. **Logout**: Click logout in profile modal → Cleared session

## Security Features

- JWT token storage in localStorage
- Password hashing handled by backend
- Form validation prevents empty submissions
- Secure API communication with proper error handling
