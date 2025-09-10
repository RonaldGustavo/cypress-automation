export function getPost(id) {
  return cy.request(`https://jsonplaceholder.typicode.com/posts/${id}`);
}

export function createPost(data) {
  return cy.request('POST', 'https://jsonplaceholder.typicode.com/posts', data);
}
