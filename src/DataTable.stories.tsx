import type { Meta, StoryObj } from '@storybook/react';
import DataTable from './DataTable';

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof DataTable>;

export const BasicTable: Story = {
  args: {
    data: {
      columns: [
        { label: 'Name', key: 'name' },
        { label: 'Age', key: 'age' },
        { label: 'Salary', key: 'salary' },
      ],
      rows: [
        { name: 'Rahul', age: 38, salary: 121212 },
        { name: 'Satish', age: 37, salary: 234234 },
        { name: 'John', age: 42, salary: 150000 },
        { name: 'Alice', age: 28, salary: 95000 },
      ],
    },
  },
};

export const EmptyTable: Story = {
  args: {
    data: {
      columns: [
        { label: 'Name', key: 'name' },
        { label: 'Age', key: 'age' },
        { label: 'Email', key: 'email' },
      ],
      rows: [],
    },
  },
};

export const LargeDataset: Story = {
  args: {
    data: {
      columns: [
        { label: 'ID', key: 'id' },
        { label: 'Product', key: 'product' },
        { label: 'Price', key: 'price' },
        { label: 'Stock', key: 'stock' },
        { label: 'Category', key: 'category' },
      ],
      rows: Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        product: `Product ${i + 1}`,
        price: Math.floor(Math.random() * 1000) + 10,
        stock: Math.floor(Math.random() * 100),
        category: ['Electronics', 'Clothing', 'Food', 'Books'][Math.floor(Math.random() * 4)],
      })),
    },
  },
};

export const EmployeeData: Story = {
  args: {
    data: {
      columns: [
        { label: 'Employee Name', key: 'name' },
        { label: 'Department', key: 'department' },
        { label: 'Position', key: 'position' },
        { label: 'Years', key: 'years' },
        { label: 'Salary', key: 'salary' },
      ],
      rows: [
        { name: 'John Doe', department: 'Engineering', position: 'Senior Developer', years: 5, salary: 120000 },
        { name: 'Jane Smith', department: 'Marketing', position: 'Manager', years: 8, salary: 110000 },
        { name: 'Bob Johnson', department: 'Sales', position: 'Representative', years: 3, salary: 75000 },
        { name: 'Alice Williams', department: 'Engineering', position: 'Junior Developer', years: 1, salary: 65000 },
        { name: 'Charlie Brown', department: 'HR', position: 'Specialist', years: 4, salary: 70000 },
      ],
    },
  },
};
