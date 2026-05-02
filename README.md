# 🌍 WANDR - Smart Travel Planner
> **Plan. Voyage. Repeat.**

---

## Overview
WANDR is an AI-powered platform for **smart, personalized, real-time travel planning**. By consolidating fragmented travel data into one intelligent ecosystem, we bridge the gap between dreaming and doing.

---

## The Workflow
WANDR moves you through a seamless journey from the first click to the final boarding pass:

**Plan** ➔ **Optimize** ➔ **Visualize** ➔ **Customize** ➔ **Travel**

---

## Core System Flow
The engine processes natural language and constraints to output a living document.
```mermaid
graph TD
    A[User Input: Budget/Prefs] --> B{AI + NLP Engine}
    B --> C[Smart Itinerary]
    B --> D[Cost Model]
    C --> E[Map Visualization]
    D --> E
    E --> F[Live Editing & Optimization]
    F --> G[Final Travel Plan]
    
    %% Style definition: Pink background with forced Black text %%
    style B fill:#f9f,stroke:#333,stroke-width:2px,color:#000
```


System Architecture
Our architecture is built for speed and real-time data ingestion.
graph DIR

    UI[User Interface] --> AI[AI Engine: NLP + Logic]
    AI --> Data{Data Layer}
    Data --> Maps[Maps API]
    Data --> WX[Weather Service]
    Data --> $$[Cost Model]
    Maps & WX & $$ --> Out[Real-time Output]


# Feature Modules

WANDR is built on a modular architecture where intelligence meets real-world utility. Each module works in sync to deliver a frictionless travel experience.

---

## Intelligence
*The brain of WANDR, powered by advanced machine learning.*

*   **Semantic NLP Engine:** Go beyond keywords. Input natural phrases like *"I want a chill vibe in Bali"* or *"3 days of high-energy urban exploration in Tokyo,"* and the engine understands the intent.
*   **Adaptive Personalization:** A feedback loop that learns from your past bookings, skipped suggestions, and rated locations to curate future trips specifically for you.

---

## Planning
*Optimizing time and discovery through data-driven logistics.*

*   **Proximity-Based Day Logic:** Automatically groups activities within the same neighborhood to minimize transit time and maximize exploration.
*   **Hidden Gem Discovery:** Taps into local datasets and social sentiment to suggest off-the-beaten-path spots that aren't on standard "top 10" lists.

---

## Maps (The Core Engine)
*The central hub where all data points converge into a visual journey.*

*   **Real-Time Polyline Rendering:** Visualizes your routes instantly with live pathfinding between every stop on your itinerary.
*   **Interactive Canvas (Drag & Drop):** Total flexibility. Move a pin to a different location or swap the order of stops directly on the map, and your schedule updates in real-time.

---

## Real-Time & Budget
*Maintaining the pulse of your trip and your wallet.*

*   **Dynamic Live Data:** 
    *   **Weather Alerts:** Instant notifications if rain or extreme heat might impact your outdoor plans.
    *   **Crowd Density:** Insights into peak hours for popular attractions to help you skip the lines.
*   **Smart Expense Tracking:** 
    *   **Live Currency Conversion:** Automatically converts local spending into your home currency.
    *   **Budget Pacing:** Visual indicators showing if you are under or over your planned daily spend.

---

### Core Idea
**Multiple Apps ❌ → One Smart Platform ✅**



## Technical Architecture

| Layer | Technology | Use Case |
| :--- | :--- | :--- |
| **Styling** | **NativeWind** | Utility-first styling using Tailwind CSS for React Native. |
| **Maps & Data** | **react-native-maps** | Integrated map rendering using Google Maps as the provider. |
| **Maps Services** | **Google Maps API** | Fetching map tiles, navigation data, and place details. |
| **State Management** | **Zustand** | Lightweight, fast state management for app-wide data. |
| **Backend Runtime** | **Node.js** | Scalable JavaScript runtime for server-side logic. |
| **API Framework** | **Express.js** | Building the RESTful API communication layer. |
| **Real-time Engine** | **Socket.IO** | WebSockets for live itinerary changes and SOS features. |
| **Database** | **MongoDB** | NoSQL database for flexible travel data storage. |
| **ORM** | **Mongoose** | Object Modeling and schema validation for MongoDB. |
| **Authentication** | **JWT** | Secure, stateless user authentication via JSON Web Tokens. |
| **Security** | **bcrypt** | High-level password hashing and encryption. |



## SDGs Alignment: Travel with Purpose
We believe in traveling responsibly. Our AI prioritizes routes and businesses that align with global goals.

```mermaid
graph TD
    subgraph "Core Sustainability Goals"
    direction LR
    S11[<b>SDG 11: Sustainable Cities</b>]
    S12[<b>SDG 12: Responsible Consumption</b>]
    S08[<b>SDG 8: Economic Growth</b>]
    S13[<b>SDG 13: Climate Action</b>]
    S09[<b>SDG 9: Innovation</b>]
    end

    %% Style Definitions for Bright Colors with Black Text %%
    style S11 fill:#00FF00,stroke:#000,stroke-width:2px,color:#000
    style S12 fill:#FFFF00,stroke:#000,stroke-width:2px,color:#000
    style S08 fill:#00FFFF,stroke:#000,stroke-width:2px,color:#000
    style S13 fill:#FF00FF,stroke:#000,stroke-width:2px,color:#000
    style S09 fill:#FF9900,stroke:#000,stroke-width:2px,color:#000
```

_WANDR - Where Planning Ends & Travel Begins ✈️_
