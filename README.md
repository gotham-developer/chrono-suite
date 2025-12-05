# ChronoSuite

A modern and responsive time–intelligence toolkit built with **React**, **Vite**, and **Bootstrap**.  
The app focuses on clean UI, Material-inspired styling, modular architecture, and a smooth user experience across devices.

## Features

- Real-time **Live Age Calculator** with continuous updates
- **Date Period Calculator** to compute exact Y/M/D differences
- **Event Timer** to track time since or until any event
- Clean Material-3-inspired UI using pure Bootstrap
- Structured and scalable component architecture
- Responsive layout and consistent design system
- Reusable date input components with masking and validation
- Organized utility modules for date and time computations

## Technology Stack

- **React** (Vite + JSX)
- **Bootstrap 5** for layout and styling
- **Bootstrap Icons**
- **JavaScript (ES Modules)**
- Modular utilities for date and time calculations

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173/
```

## Project Structure

```
src/
  layout/
    MainLayout.jsx
  navigation/
    FeatureTabs.jsx
  components/
    date/
      DateField.jsx
      DatePickerInput.jsx
    ui/
      MetricCard.jsx
      Chip.jsx
      SegmentTabs.jsx
    common/
      EmptyState.jsx
  features/
    live-age/
      LiveAgeCalculator.jsx
      liveAgeUtils.js
    date-period/
      DatePeriodCalculator.jsx
      periodUtils.js
    event-timer/
      EventTimer.jsx
      eventUtils.js
  Utils/
    dateUtils.js
  styles/
    style.css
  App.jsx
  main.jsx
```

This structure keeps layout, navigation, feature modules, shared UI components, and utilities clearly separated for scalability and maintainability.

## Build for Production

```bash
npm run build
```

The optimized output will be generated in the `dist` directory.

## Deployment

This project supports subpath deployments (such as GitHub Pages) through:

```
import.meta.env.BASE_URL
```

This ensures all assets (icons, styles, images) resolve correctly in production environments.

## Future Enhancements

- Add theme switching (Material-3 Light/Dark)
- Export results as PDF or image
- Add recurring event timers
- Add age milestones insights panel
- Add timeline visualizations for date ranges
- Enable PWA support for offline usage

## License

This project is available for personal and educational use.  
Feel free to modify and adapt it as needed.
