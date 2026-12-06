# Experience Runtime – React Native

A modular, configuration-driven Experience Runtime built using **React Native, TypeScript, and Redux Toolkit**. It dynamically fetches experience definitions from a backend and renders the appropriate modules based on experience type, version, configuration, and enabled status.

### Key Features
- Modular Architecture:** Independent modules for Tarot, Gemstone, and Astrologer Consultation.
- Configuration-Driven Rendering:** Dynamically renders experiences using backend definitions.
- Redux Toolkit:** Centralized state management with `createAsyncThunk` for API operations.
- Experience Registry:** Maps experience types to their respective components without complex conditional rendering.
- API Versioning:** Supports independent experience versions while maintaining backward compatibility.
- Scalability:** Allows new experiences to be added with minimal changes to existing modules.
- Error Handling:** Handles API failures, unsupported versions, invalid configurations, and rendering errors.
- Reusable Components:** Promotes separation of concerns and consistent UI development.

### Architecture Goals
- Maintain clear separation between platform infrastructure and business modules.
- Enable independent development and maintenance of experiences.
- Support future backend and AI integration.
- Ensure reliability, extensibility, and maintainability.

### Tech Stack
React Native CLI | TypeScript | Redux Toolkit | REST API | Async Thunk