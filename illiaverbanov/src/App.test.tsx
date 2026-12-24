/// <reference types="node" />
import { existsSync } from 'node:fs'
import { render, screen } from '@testing-library/react'
import App from './App'
import { profile } from './data/profile'

test('every CV button downloads a file that exists', () => {
  render(<App />)
  const links = screen.getAllByRole('link', { name: 'Download CV' })
  expect(links).toHaveLength(2)
  for (const link of links) {
    expect(link).toHaveAttribute('href', profile.cvHref)
    expect(link).toHaveAttribute('download')
  }
  expect(existsSync(`public${profile.cvHref}`)).toBe(true)
})

test('every section link has a target', () => {
  const { container } = render(<App />)
  for (const link of container.querySelectorAll('nav a')) {
    expect(container.querySelector(link.getAttribute('href')!)).toBeInTheDocument()
  }
})
