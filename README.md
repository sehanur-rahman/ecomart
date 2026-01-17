# 🌱 EcoMart – Eco-Friendly E-Commerce Application

EcoMart is a simple and modern eco-friendly product showcase application built using Next.js 15/16 (App Router).  
The project focuses on clean UI design, reusable components, mock authentication, and product listing using static JSON data.

---

## Project Description

EcoMart promotes sustainable and eco-friendly living by showcasing environmentally responsible products.  
Users can browse products, view detailed product information, and use a mock login system to experience authentication flow.  
The application is fully responsive and designed with a professional landing page layout.

---

## Route Summary

| Route | Description |
|------|------------|
| `/` | Landing page with hero slider and multiple sections |
| `/login` | Mock login page |
| `/items` | Public product listing page |
| `/items/[id]` | Individual product details page |

---

## Features & Technologies

- Built using **Next.js 15/16 (App Router)** and **React**
- Styled with **Tailwind CSS** and **DaisyUI**
- Hero section implemented using **Swiper.js carousel**
- Seven structured landing page sections (excluding navbar and footer)
- Product listing fetched from static **JSON data**
- Dynamic product details page using route parameters
- Mock authentication using hardcoded credentials stored in cookies
- Active navigation link highlighting
- Featured products section on the landing page
- Customer reviews section with marquee animation
- Newsletter / community subscription section
- Fully responsive layout for all screen sizes

---

## Brief Explanation of Features

The landing page introduces EcoMart with a hero carousel, eco-friendly benefits, featured products, customer reviews, pricing information, and a community call-to-action.  
A mock authentication system is implemented using hardcoded credentials and browser cookies to simulate login behavior.  
Products are displayed in a responsive grid layout and each product has a dedicated details page accessed through dynamic routing.  
The user interface is designed using Tailwind CSS and DaisyUI to ensure a clean, modern, and professional appearance.

---

## Setup & Installation

Clone the repository, install dependencies, and run the development server:

```bash
git clone <https://github.com/sehanur-rahman/ecomart>
npm install
npm run dev


