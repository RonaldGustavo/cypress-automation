describe('Posts API', () => {
  it('should GET a post and verify the response', () => {
    cy.request('https://jsonplaceholder.typicode.com/posts/1')
      .its('status').should('eq', 200);
    cy.request('https://jsonplaceholder.typicode.com/posts/1')
      .its('body').should((body) => {
        expect(body).to.have.property('id', 1);
      });
  });
});
