# React Update Phases

React updates the UI in two major phases:

## 1. Rendering Phase

During rendering, React performs reconciliation.

### Reconciliation Steps

1. Create a New Virtual DOM (NVD).
2. Compare the Old Virtual DOM (OVD) with the New Virtual DOM (NVD).
3. Use the Diffing Algorithm to identify changes.
4. Store the detected updates.

### Diffing Algorithm

React compares:

1. Two trees
2. Two nodes
3. Two attributes (props)
4. Two children

### Example

#### Real DOM

```text
html
├── head
└── body
    └── main
        └── div
            └── h1
                └── Hello
```

#### Old Virtual DOM (OVD)

```text
html
├── head
└── body
    └── main
        └── div
            └── h1
                └── Hello
```

#### New Virtual DOM (NVD)

```text
html
├── head
└── body
    └── main
        └── div
            └── h1
                └── Hy
```

React detects that only the text content has changed:

```html
<h1>Hello</h1>
```

↓

```html
<h1>Hy</h1>
```

The update is saved for the next phase.

---

## 2. Commit Phase

React integrates the detected changes into the Real DOM.

### Actions

- Update the Real DOM.
- Apply only the necessary changes.
- Reflect the changes in the UI.

### Result

```html
<h1>Hy</h1>
```

is displayed on the screen.

---

## Flow

```text
State/Props Change
        │
        ▼
Rendering Phase
        │
        ▼
Reconciliation
(Create NVD)
        │
        ▼
Compare OVD & NVD
        │
        ▼
Diffing Algorithm
        │
        ▼
Store Updates
        │
        ▼
Commit Phase
        │
        ▼
Update Real DOM
        │
        ▼
Updated UI
```

## Fiber
RDOM -> VDOM -> Fiber Tree


## how to install react using npm 
