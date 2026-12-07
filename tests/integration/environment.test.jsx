
// @vitest-environment jsdom

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

function TestComponent() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Movie Studio</h1>

            <p>Count: {count}</p>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

describe('Integration testing environment', () => {
    it('renders a React component', () => {
        render(<TestComponent />);

        expect(
            screen.getByRole('heading', { name: 'Movie Studio' })
        ).toBeInTheDocument();
    });

    it('updates the UI after user interaction', async () => {
        const user = userEvent.setup();

        render(<TestComponent />);

        expect(screen.getByText('Count: 0')).toBeInTheDocument();

        await user.click(
            screen.getByRole('button', { name: 'Increase' })
        );

        expect(screen.getByText('Count: 1')).toBeInTheDocument();
    });
});
