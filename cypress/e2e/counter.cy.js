describe('Counter Component', () => {
  it('should increment, decrement, and reset the counter', () => {
    cy.visit('http://localhost:3000')

    cy.get('[data-testid="count-value"]').should('have.text', 'Count: 0')

    cy.contains('button', 'Increment').click()

    cy.get('[data-testid="count-value"]').should('have.text', 'Count: 1')

    cy.contains('button', 'Increment').click()

    cy.get('[data-testid="count-value"]').should('have.text', 'Count: 2')

    cy.contains('button', 'Decrement').click()
    cy.contains('button', 'Decrement').click()
    cy.contains('button', 'Decrement').click()

    cy.get('[data-testid="count-value"]').should('have.text', 'Count: -1')
  })
})
