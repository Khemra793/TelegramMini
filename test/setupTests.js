import { expect } from 'vitest'

// expose vitest's expect as global so jest-dom can extend it
globalThis.expect = expect

// import jest-dom after expect is available
;(async () => {
	await import('@testing-library/jest-dom')
})()
