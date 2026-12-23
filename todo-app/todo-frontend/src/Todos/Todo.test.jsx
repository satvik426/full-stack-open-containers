import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import Todo from './Todo';

describe('<Todo />', () => {
  test('renders undone todo and calls handlers', async () => {
    const todo = { _id: '1', text: 'Write Docker tests', done: false };
    const deleteTodo = vi.fn();
    const completeTodo = vi.fn();
    const user = userEvent.setup();

    render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />);

    expect(screen.getByText('Write Docker tests')).toBeInTheDocument();
    expect(screen.getByText('This todo is not done')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Set as done/i }));
    expect(completeTodo).toHaveBeenCalledWith(todo);

    await user.click(screen.getByRole('button', { name: /Delete/i }));
    expect(deleteTodo).toHaveBeenCalledWith(todo);
  });

  test('renders completed todo without Set as done button', () => {
    const todo = { _id: '2', text: 'Ship container', done: true };

    render(<Todo todo={todo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />);

    expect(screen.getByText('Ship container')).toBeInTheDocument();
    expect(screen.getByText('This todo is done')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Set as done/i })).toBeNull();
  });
});
