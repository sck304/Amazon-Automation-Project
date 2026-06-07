# Amazon Automation Testing Framework using Playwright

## Project Overview

This project is an End-to-End (E2E) automation testing framework developed using Playwright with JavaScript following the Page Object Model (POM) design pattern.

The framework automates and validates major Amazon user workflows including:

- User Registration
- Login
- Product Search
- Add to Cart
- Cart Validation
- Cart Update Operations
- Checkout Flow Validation
- Logout

The framework is built with reusable components and follows industry-level automation practices.

---

# Tech Stack

### Automation Tool
- Playwright

### Programming Language
- JavaScript

### Framework
- Playwright Test Framework

### Design Pattern
- Page Object Model (POM)

### Assertion Library
- Playwright Assertions

### Test Data Management
- JSON

### Reporting
- HTML Reporter

### Browser Supported
- Chromium

---

# Project Structure

```text
Playwright_Amazon-POManager
│
├── pages
│   ├── Homepage.js
│   ├── Loginpage.js
│   ├── Productsearchpage.js
│   ├── Productdetailpage.js
│   ├── Cartpage.js
│   ├── LogoutPage.js
│   └── POManager.js
│
├── tests
│   │
│   ├── login
│   │
│   │
│   ├── registration
│   │   
│   │
│   ├── cart
│   │ 
│   │
│   └── logout
│   
│
├── testdata
│   └── userRegistrationData.json
│
├── playwright.config.js
│
├── package.json
│
└── README.md