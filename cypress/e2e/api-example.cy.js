import { getPost, createPost } from '../support/api/postsApi';

describe('API Automation Example', () => {
  it('should GET a post and verify the response', () => {
    getPost(1).its('status').should('eq', 200);
    getPost(1).its('body').should((body) => {
      expect(body).to.have.property('id', 1);
      expect(body).to.have.property('userId');
      expect(body).to.have.property('title');
      expect(body).to.have.property('body');
    });
  });

  it('should POST a new post and verify the response', () => {
    createPost({ title: 'foo', body: 'bar', userId: 1 }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('title', 'foo');
      expect(response.body).to.have.property('body', 'bar');
      expect(response.body).to.have.property('userId', 1);
      expect(response.body).to.have.property('id');
    });
  });
});