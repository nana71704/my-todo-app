# To-Do App Wireframe

## Style Guide (using Tailwind CSS)

### Colors

- **Primary:** `bg-blue-500`, `text-white`
- **Secondary:** `bg-gray-200`, `text-gray-800`
- **Accent:** `bg-green-500`, `text-white`
- **Error:** `bg-red-500`, `text-white`
- **Priority High:** `bg-red-200`, `text-red-800`
- **Priority Medium:** `bg-yellow-200`, `text-yellow-800`
- **Priority Low:** `bg-green-200`, `text-green-800`

### Typography

- **Headings:** `text-2xl font-bold`, `text-xl font-semibold`
- **Body:** `text-base`
- **Labels:** `text-sm font-medium text-gray-600`

### Spacing

- **Padding:** `p-4`, `p-6`
- **Margin:** `m-2`, `m-4`
- **Gaps:** `gap-4`

### Components

- **Button:** `bg-blue-500 text-white font-bold py-2 px-4 rounded`
- **Input:** `border border-gray-300 rounded-md p-2`
- **Card:** `bg-white shadow-md rounded-lg p-4`

---

## Main View

```
+-------------------------------------------------------------------+
| To-Do App                                        [Add New Task]   |
+-------------------------------------------------------------------+
|                                                                   |
|   [Filter by Category v]  [Filter by Priority v]  [Sort by Due Date ^] |
|                                                                   |
|   +---------------------------------------------------------------+
|   |                                                               |
|   |   [ ] **Buy groceries**                     [Edit] [Delete]   |
|   |       Due: 2023-10-28                       Priority: High    |
|   |       Category: Personal                                      |
|   |                                                               |
|   +---------------------------------------------------------------+
|   |                                                               |
|   |   [x] **Finish project report**             [Edit] [Delete]   |
|   |       Due: 2023-10-26                       Priority: Medium  |
|   |       Category: Work                                        |
|   |                                                               |
|   +---------------------------------------------------------------+
|   |                                                               |
|   |   [ ] **Call the doctor**                   [Edit] [Delete]   |
|   |       Due: 2023-10-27                       Priority: Low     |
|   |       Category: Health                                      |
|   |                                                               |
|   +---------------------------------------------------------------+
|                                                                   |
+-------------------------------------------------------------------+
```

## Add/Edit Task Modal

```
+-------------------------------------------------------------------+
| Add New Task                                                 [X]  |
+-------------------------------------------------------------------+
|                                                                   |
|   Task Name:                                                      |
|   +-----------------------------------------------------------+   |
|   | Buy groceries                                             |   |
|   +-----------------------------------------------------------+   |
|                                                                   |
|   Due Date:               Category:                             |
|   +---------------------+   +---------------------------------+   |
|   | 2023-10-28          |   | Personal                        |   |
|   +---------------------+   +---------------------------------+   |
|                                                                   |
|   Priority:                                                       |
|   +-----------------------------------------------------------+   |
|   | [High]  Medium   Low                                      |   |
|   +-----------------------------------------------------------+   |
|                                                                   |
|                                                                   |
|                                          [Cancel] [Save Task]   |
|                                                                   |
+-------------------------------------------------------------------+
```
