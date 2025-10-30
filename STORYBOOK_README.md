# React Components Library - Storybook

A collection of reusable, type-safe React components built with TypeScript, documented with Storybook.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (for compatibility with current setup)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd react-components

# Install dependencies
npm install --legacy-peer-deps
```

### Running Storybook

```bash
# Start Storybook development server
npm run storybook
```

This will start Storybook at [http://localhost:6006](http://localhost:6006)

### Building Storybook

```bash
# Build static Storybook for deployment
npm run build-storybook
```

The built files will be in the `storybook-static` directory.

## 📦 Components

### DataTable
A sortable data table component with support for custom columns and rows.

**Features:**
- ✅ Sortable columns (click headers to toggle asc/desc)
- ✅ Type-safe column and row definitions
- ✅ Empty state handling
- ✅ Responsive design

**Stories:**
- Basic Table
- Empty Table
- Large Dataset
- Employee Data

### Form
A flexible form component supporting both simple and multi-step forms with built-in validation.

**Features:**
- ✅ Multiple input types (text, email, password, number, textarea, select, checkbox, date)
- ✅ Built-in validation (required, minLength, maxLength, pattern)
- ✅ Custom validation functions
- ✅ Multi-step form wizard
- ✅ Step indicators
- ✅ Form reset functionality
- ✅ Loading states

**Stories:**
- Simple Form
- All Input Types
- Login Form
- Contact Form
- Form with Validation
- Multi-Step Form
- Registration Wizard

### InfiniteScrollList
A performant infinite scroll component using the Intersection Observer API.

**Features:**
- ✅ Lazy loading of items
- ✅ Customizable loading threshold
- ✅ Custom loader component
- ✅ Generic type support for any data
- ✅ Efficient rendering with React Fragments

**Stories:**
- Basic List
- User List (with avatars)
- Product Catalog (grid layout)
- Custom Styled (gradient cards)

## 🏗️ Project Structure

```
react-components/
├── .storybook/          # Storybook configuration
│   ├── main.ts
│   └── preview.ts
├── src/                 # Component source files and stories
│   ├── DataTable.tsx
│   ├── DataTable.stories.tsx
│   ├── Form.tsx
│   ├── Form.stories.tsx
│   ├── InfiniteScrollList.tsx
│   ├── InfiniteScrollList.stories.tsx
│   └── Introduction.mdx
├── data-table/          # Standalone DataTable project
├── form/                # Standalone Form project
├── infinite-scroll/     # Standalone InfiniteScrollList project
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠️ Development

### Component Development Workflow

1. Create your component in the `src/` directory
2. Create a corresponding `.stories.tsx` file
3. Run Storybook to see your component in action
4. Iterate and refine based on the interactive preview

### Adding a New Story

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import YourComponent from './YourComponent';

const meta: Meta<typeof YourComponent> = {
  title: 'Components/YourComponent',
  component: YourComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof YourComponent>;

export const Default: Story = {
  args: {
    // your props here
  },
};
```

## 📖 Documentation

Each component includes:
- **Interactive Examples**: Live component demos you can interact with
- **Controls**: Adjust props in real-time to see changes
- **Code Snippets**: Copy-paste ready code examples
- **TypeScript Types**: Full type definitions for all props

## 🧪 Usage Examples

### DataTable

```typescript
import DataTable from './DataTable';

const data = {
  columns: [
    { label: 'Name', key: 'name' },
    { label: 'Age', key: 'age' },
  ],
  rows: [
    { name: 'John', age: 30 },
    { name: 'Jane', age: 25 },
  ],
};

<DataTable data={data} />
```

### Form

```typescript
import Form from './Form';

const fields = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    required: true,
  },
];

<Form
  fields={fields}
  onSubmit={(data) => console.log(data)}
  submitLabel="Submit"
/>
```

### InfiniteScrollList

```typescript
import InfiniteScrollList from './InfiniteScrollList';

<InfiniteScrollList
  items={items}
  hasMore={hasMore}
  isLoading={isLoading}
  loadMore={loadMore}
  renderItem={(item) => <div>{item.name}</div>}
/>
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

ISC

## 🔗 Links

- [Storybook Documentation](https://storybook.js.org/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

Built with ❤️ using React, TypeScript, and Storybook
