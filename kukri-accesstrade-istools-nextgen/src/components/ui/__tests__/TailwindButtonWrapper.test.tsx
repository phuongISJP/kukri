import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TailwindButton } from '../Button';

describe('TailwindButton wrapper (ui/Button.tsx)', () => {
  it('SHOULD render primary variant WHEN variant=primary is passed', () => {
    // given
    const underTest = (<TailwindButton variant="primary">Primary</TailwindButton>);
    // when
    render(underTest);
    // then
    expect(screen.getByRole('button', { name: 'Primary' })).toBeInTheDocument();
  });

  it('SHOULD render destructive mapping WHEN variant=danger is passed', () => {
    // given
    const underTest = (<TailwindButton variant="danger">Danger</TailwindButton>);
    // when
    render(underTest);
    // then
    expect(screen.getByRole('button', { name: 'Danger' })).toBeInTheDocument();
  });

  it('SHOULD render default mapping WHEN variant=success is passed', () => {
    // given
    const underTest = (<TailwindButton variant="success">Success</TailwindButton>);
    // when
    render(underTest);
    // then
    expect(screen.getByRole('button', { name: 'Success' })).toBeInTheDocument();
  });

  it('SHOULD render secondary variant WHEN variant=secondary is passed', () => {
    // given
    const underTest = (<TailwindButton variant="secondary">Secondary</TailwindButton>);
    // when
    render(underTest);
    // then
    expect(screen.getByRole('button', { name: 'Secondary' })).toBeInTheDocument();
  });

  it('SHOULD pass size/loading/disabled/fullWidth props WHEN provided', () => {
    // given
    const underTest = (
      <TailwindButton size="lg" loading disabled fullWidth>
        Big
      </TailwindButton>
    );
    // when
    const { container } = render(underTest);
    // then
    const btn = container.querySelector('button');
    expect(btn).toBeDisabled();
    expect(btn).toHaveTextContent('Big');
    // Check for loading indicator
    expect(container.querySelector('svg[role="img"][aria-label="Loading animation"]')).toBeInTheDocument();
  });
});
