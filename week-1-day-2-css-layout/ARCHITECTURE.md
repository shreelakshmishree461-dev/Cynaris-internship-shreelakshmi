# TechSpace – Architecture

## 1. Overview

TechSpace is a static responsive website built using HTML5 and CSS3.

## 2. Architecture Flow

```text
User
  |
  v
Browser
  |
  v
index.html
  |
  v
styles.css
  |
  v
Responsive Website
```

## 3. Components

- Header: Contains the logo and navigation.
- Hero Section: Displays the main introduction.
- Services Section: Displays three service cards.
- About Section: Provides project information.
- Footer: Displays copyright information.

## 4. CSS Layout Architecture

### Flexbox

Used in the navigation container to align the logo and navigation links.

### CSS Grid

Used in the services section to arrange three cards in columns.

### Media Queries

Used to adjust the layout for tablet and mobile screens.

## 5. Backend and Database

This is a static frontend project.

- No backend APIs.
- No database.
- No database migrations.
