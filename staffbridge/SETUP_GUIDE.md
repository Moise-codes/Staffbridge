# StaffBridge Full-Stack Setup & Configuration Guide

## 🎯 Project Overview
**StaffBridge** is a comprehensive business management system with:
- Employee & Department Management
- Authentication with OTP verification
- Real-time Chat & Meetings
- Payment Integration (Stripe)
- Notifications System

---

## ✅ Completed Configurations

### 1. **Environment Variables Setup**

#### Backend (.env)
Located: `backend/.env`

Required variables:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/staffbridge
JWT_SECRET=staffbridge-secret-key-2026
EMAIL_USER=moiseyehovayire@gmail.com
EMAIL_PASS=lucz hkso tcxi fwth
EMAIL_FROM=StaffBridge Team
PORT=3000
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_key_here
REDIS_URL=redis://localhost:6379
```

#### Frontend (.env)
Located: `frontend/.env`

Required variables:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

---

## 🔐 Email Configuration (OTP Sending)

### Current Setup
- **Email Provider**: Gmail with App Password
- **Sender Email**: moiseyehovayire@gmail.com
- **App Password**: lucz hkso tcxi fwth (Already configured in .env)

### How OTP Works
1. User signs up with email
2. Backend generates random 4-digit OTP
3. OTP is cached for 60 seconds using Redis/Cache Manager
4. Email is sent via nodemailer with HTML template
5. User verifies OTP within 60 seconds
6. On successful verification, tempToken is issued

### Email Service Details
- **File**: `backend/src/modules/email-otp/email-otp.service.ts`
- **Method**: `sendOtp(email, otp, name)`
- **Template**: Professional HTML with OTP display
- **Expiry**: 1 minute (60 seconds)

---

## 🔗 Full-Stack Integration Status

### Frontend-Backend Connection

#### API Endpoints Configured
✅ **POST /api/auth/register/owner**
- Creates new user account
- Generates and sends OTP
- Returns: `{ message, email }`

✅ **POST /api/auth/verify-otp**
- Verifies OTP token
- Updates user verified status
- Returns: `{ message, tempToken }`

✅ **POST /api/auth/login**
- Authenticates existing user
- Returns JWT token

✅ **POST /api/auth/register/company**
- Creates company profile
- Requires JWT token

#### Frontend API Client
- **File**: `frontend/src/services/api.ts`
- **Base URL**: Reads from `VITE_API_BASE_URL`
- **Features**: Automatic error handling, JSON encoding

#### Components Updated
✅ **Signup.tsx**
- Now calls `api.registerOwner()`
- Sends user data to backend
- Shows loading state during registration
- Redirects to OTP verification

✅ **OtpVerification.tsx**
- Now calls `api.verifyOtp()`
- Verifies OTP with backend
- Stores tempToken for company setup
- Shows loading state

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- Redis (for OTP caching)

### Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Setup database (Prisma migrations already exist)
npx prisma migrate deploy

# Start development server
npm run start:dev
```

### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 📋 Complete Workflow

### User Registration & Verification Flow

1. **Signup Page**
   - User enters: Name, Phone, Email, Password
   - Frontend validates form
   - Calls `api.registerOwner()`

2. **Backend Processing**
   - Checks if email exists
   - Hashes password with bcrypt
   - Creates user record
   - Generates 4-digit OTP
   - Caches OTP for 60 seconds
   - Sends email with OTP

3. **OTP Verification**
   - User receives email from StaffBridge
   - Enters 4-digit OTP
   - Calls `api.verifyOtp()`

4. **Backend Verification**
   - Retrieves OTP from cache
   - Validates against user input
   - Updates user `isVerified` status
   - Issues tempToken

5. **Company Setup**
   - User redirected to company info page
   - Uses tempToken to register company
   - Account fully activated

---

## 🔧 Database Structure

### Key Models
- **User**: name, email, password, phoneNumber, isVerified
- **Company**: name, industry, size, owner reference
- **Employee**: firstName, lastName, email, department, company reference
- **Department**: name, description, company reference
- **Message**: content, sender, recipient, timestamp
- **Meeting**: title, date, attendees
- **Notification**: type, message, recipient

---

## 📧 Email Template Preview

```
StaffBridge Verification

Hello [Name],

Your OTP verification code is:

[4-DIGIT-CODE]

This code expires in 1 minute.

If you didn't request this code, please ignore this email.

Best regards,
The StaffBridge Team
```

---

## 🐛 Troubleshooting

### OTP Not Sending
- ✅ Check `.env` EMAIL_USER and EMAIL_PASS
- ✅ Verify Gmail app password (not regular password)
- ✅ Ensure Redis is running for cache

### Frontend-Backend Not Connecting
- ✅ Check `VITE_API_BASE_URL` in frontend `.env`
- ✅ Ensure backend is running on PORT 3000
- ✅ Verify CORS is enabled in backend

### Database Errors
- ✅ Check `DATABASE_URL` in `.env`
- ✅ Run `npx prisma migrate deploy`
- ✅ Verify PostgreSQL is running

---

## ✨ What's Integrated

### ✅ Security
- JWT authentication (24-hour expiry)
- Password hashing with bcrypt
- OTP verification
- CORS protection

### ✅ Communication
- Nodemailer email sending
- WebSocket chat system
- Meeting notifications

### ✅ Database
- Prisma ORM with PostgreSQL
- 15+ migrations ready
- Type-safe queries

### ✅ API
- RESTful architecture
- Global error handling
- Request validation

---

## 📱 Next Steps

1. **Start Backend**: `npm run start:dev` in backend folder
2. **Start Frontend**: `npm run dev` in frontend folder
3. **Test Signup**: Go to signup page and register
4. **Check Email**: Verify OTP is received at your inbox
5. **Complete Setup**: Finish company profile to activate account

---

## 📞 Support

For issues or questions:
- Check `.env` files configuration
- Verify all services (DB, Redis, SMTP) are running
- Check browser console for frontend errors
- Check terminal for backend errors

---

**Last Updated**: May 25, 2026
**Version**: 1.0 - Full Stack Integration Complete
