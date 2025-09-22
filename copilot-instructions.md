<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

This workspace contains a Swedish children's math practice web application called "Matematik" built with HTML, CSS, JavaScript, and Bootstrap.

## Project Overview

The app is a complete educational tool for children aged 7-11 to practice basic arithmetic operations (addition, subtraction, multiplication, division) with age-appropriate difficulty levels.

## Current Features

- **Responsive Design**: Optimized for desktop, tablet, and iPhone with progressive scaling
- **Swedish Language**: All UI text and messages are in Swedish
- **Age-Based Difficulty**: 5 levels (1=7yr, 2=8yr, 3=9yr, 4=10yr, 5=11yr) with appropriate number ranges
- **Problem Count Options**: 4, 8, 12, or 15 problems per session
- **Four Operations**: Addition (+), Subtraction (-), Multiplication (×), Division (÷)
- **Interactive Grid**: Responsive grid layout (5/4/3/2/1 columns based on screen size)
- **Progress Tracking**: Visual progress bar and real-time scoring
- **Celebration Features**:
  - Success messages with bunny emojis (🐰) for perfect scores
  - Large animated celebration bunny (60px) that bounces
  - Messages and bunny persist until manually dismissed
- **iOS Optimization**:
  - Numeric keyboard on mobile devices
  - Apple touch icons for home screen shortcuts
  - PWA-ready with proper meta tags

## Technical Stack

- **HTML5**: Semantic structure with Bootstrap components
- **Bootstrap 5.3**: Responsive framework with custom color scheme
- **CSS3**: External stylesheet with custom variables and animations
- **JavaScript ES6**: Class-based MathApp with Swedish localization
- **Google Fonts**: Open Sans (body) + Fredoka One (playful title)
- **Bootstrap Icons**: UI iconography including heart icon

## File Structure

- `index.html`: Main application structure
- `style.css`: Custom styling with responsive breakpoints
- `script.js`: Application logic and Swedish translations
- `120.png`, `152.png`, `180.png`: iOS app icons

## Design Guidelines

- **Color Scheme**: Desaturated colors with 20% increased saturation
  - Problems: Sage green (#5FA15F)
  - Difficulty: Lavender (#8A5FA1)
  - Operations: Brown (#A1845F)
  - Primary: Blue-gray (#5F7EA1)
- **Typography**: Child-friendly with Fredoka One for title, Open Sans for content
- **Mobile-First**: Progressive enhancement for larger screens
- **Swedish Content**: All user-facing text must be in Swedish
- **Age-Appropriate**: Content and difficulty suitable for elementary school children

## Development Practices

- No inline styles (use CSS classes)
- Bootstrap utility classes for spacing and layout
- Semantic HTML structure
- Progressive enhancement for mobile devices
- Clean separation of concerns (HTML/CSS/JS)
- Swedish language throughout user interface
- Child-friendly visual feedback and celebrationse to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

This workspace contains an HTML project using Bootstrap for responsive web design.

## Project Guidelines

- Use Bootstrap 5.3 CDN for styling and components
- Follow HTML5 semantic structure
- Ensure responsive design practices
- Use Bootstrap's grid system for layouts
- Include proper meta tags for viewport and charset
- Don't include any backend code or frameworks
- Keep JavaScript minimal and focused on interactivity
- Don't add any custom design or styling beyond Bootstrap
- All buttons should be interactive and visually consistent
- Optimize for iPads and tablets and iPhones
- Clean and neat design
