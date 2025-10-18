describe('Juice Shop Homepage', () => {
  it('loads successfully', () => {
    cy.visit('/');
    cy.contains('OWASP Juice Shop').should('exist');
  });
});
