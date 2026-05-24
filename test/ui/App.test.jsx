import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../../src/App'

describe('App UI', () => {
  it('renders header and CTA', () => {
    const { container } = render(<App />)
    const header = container.querySelector('header')
    expect(within(header).getByText(/We Spa Investment/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Learn More/i })).toBeInTheDocument()
  })
})
