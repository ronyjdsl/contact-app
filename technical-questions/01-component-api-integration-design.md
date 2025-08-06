# React Dashboard Widget: Recent Customer Interactions

### Overview  
You're building a React dashboard widget to display a list of recent customer interactions—calls, emails, and chats—fetched from a GraphQL endpoint:

```graphql
recentInteractions(contactId: string): Interaction[]
```

The goal is to design a clean, performant, and maintainable component that integrates seamlessly into a modern dashboard environment.

---

## 1. Component Structure

### Architectural Breakdown

To keep the implementation modular, readable, and easy to maintain, I'd break the widget into the following components:

- **`RecentInteractionsWidget`**  
  This is the main container component. It's responsible for:
  - Fetching data from the GraphQL API
  - Managing loading, error, and empty states
  - Passing down data to child components

- **`InteractionList`**  
  A pure presentational component that receives a list of interactions and renders them.

- **`InteractionItem`**  
  Responsible for rendering individual interactions with context-aware formatting and appropriate icons (e.g., phone, chat, mail).

### Support Components

- **`LoadingSkeleton`** – Displays a placeholder layout while data is loading.
- **`ErrorMessage`** – Shows a helpful error message with optional retry support.

### Type Safety

Using TypeScript, I’d define a clear `Interaction` type:

```ts
type Interaction = {
  id: string;
  type: 'call' | 'email' | 'chat';
  timestamp: string;
  channel: string;
  summary: string;
  // ...any additional metadata
};
```

Props should be strongly typed across components. For performance optimization, I’d apply `React.memo` or `useMemo` where appropriate, especially in list-heavy subcomponents.

```ts
src/
├── widgets/
│   └── RecentInteractions/
│       ├── RecentInteractionsWidget.tsx      ← main container (data fetching, state mgmt)
│       ├── components/
│       │   ├── InteractionList.tsx           ← presentational list of interactions
│       │   └── InteractionItem.tsx           ← renders single interaction
│       ├── hooks/
│       │   └── useRecentInteractions.ts       ← encapsulates GraphQL fetching logic
│       ├── types/
│       │   └── interaction.ts                ← Interaction type/interface
│       └── index.ts                          ← entrypoint for the widget
│
├── shared/
│   ├── ui/
│   │   ├── LoadingSkeleton.tsx              ← reusable across widgets/modules
│   │   └── ErrorMessage.tsx                 ← generic error display with optional retry
│   └── icons/
│       └── InteractionTypeIcon.tsx          ← abstraction over interaction type icons
│
└── apollo/
    └── client.ts                            ← Apollo client instance (if using Apollo)
```

---

## 2. Data Fetching Strategy

### Library Choice

For GraphQL integration, I'd lean toward one of the following, depending on project context:

- **Apollo Client**  
  A mature GraphQL client with robust tooling, automatic caching, and a straightforward hook-based API (`useQuery`). Ideal for most standard use cases.

- **React Query (TanStack Query)**  
  If more control over caching, retries, and data lifecycle is required, React Query with a custom GraphQL fetcher offers powerful flexibility—particularly useful in apps with mixed data sources or advanced network-state awareness.

### Fetching Logic

Example with Apollo:

```tsx
const { data, loading, error } = useQuery(RECENT_INTERACTIONS_QUERY, {
  variables: { contactId },
});
```

In the widget, I’d handle all three primary states:

- `loading`: render `LoadingSkeleton`
- `error`: render `ErrorMessage`
- `data`: pass to `InteractionList` for display

### Additional Enhancements

- **Error Handling**  
  Show clear, user-friendly messages (e.g., *“We couldn’t load recent interactions. Please try again.”*), along with a retry option.

- **Caching**  
  Leverage Apollo or React Query’s built-in caching to prevent redundant requests and improve responsiveness when switching contacts.

- **Real-time Updates**  
  Use GraphQL subscriptions or WebSockets to push live updates—especially useful in customer support or CRM scenarios.

- **Optimistic UI**  
  For cases where interactions are added in real-time elsewhere in the app, optimistic updates can improve UX by showing changes immediately.

- **Prefetching**  
  Preload interaction details on hover/focus to reduce latency when users click through for more info.

---

## 3. UX Considerations for Loading and Error States

### Loading UX

- **Initial Load**  
  Use skeleton components to reduce layout shifts and keep the UI stable while data loads.

- **Data Refresh**  
  When refreshing in the background, keep the current content visible and show a subtle spinner in the header to avoid jarring transitions.

- **Pagination / Infinite Scroll**  
  Append content progressively and display inline loaders to keep users in context.

### Error UX

- Display helpful, non-technical error messages.
- Include retry buttons and consider automatic retries with exponential backoff.
- Wrap the widget in an error boundary to isolate rendering failures.

### Empty States

- Friendly messaging when no interactions are available:  
  > “No recent interactions yet.”  
  Optionally suggest an action like starting a conversation.

### Accessibility

- Keyboard navigability and correct tab order
- Semantic HTML (`ul`, `li`, `button`)
- ARIA attributes (`aria-busy`, `aria-live`) to enhance the accessibility of dynamic web content, particularly for users of assistive technologies like screen readers
- Contrast and focus indicators in line with WCAG 2.1 AA+ to create a more accessible user experience for individuals with visual impairments

---

## 4. Performance Optimizations

### List Rendering

- **Virtualization**  
  Use `react-window` or `react-virtualized` for large lists to improve scroll performance and reduce DOM bloat.

### Re-renders

- **`React.memo`**  
  Apply to `InteractionItem` where appropriate to prevent unnecessary re-renders.

- **`useMemo` / `useCallback`**  
  Useful for memoizing derived data or functions passed as props, especially in lists or heavy rendering scenarios.

### Input Responsiveness

- **Debounce Client-Side Filters**  
  For filter/search interactions, debounce user input to avoid re-rendering or network calls on every keystroke.

---

## 5. Mobile Responsiveness

- **Responsive Design**  
  Design mobile-first. Stack content vertically on small screens and use a grid layout on larger displays.

- **Touch Targets**  
  Ensure elements are finger-friendly with appropriate spacing and tap size.

- **Infinite Scroll**  
  Especially useful on mobile to encourage continued browsing without pagination friction.

---
