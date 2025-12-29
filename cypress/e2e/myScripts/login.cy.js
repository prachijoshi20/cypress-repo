describe('Login Test Suite', () => {
    it('verify login page',()=>{
        cy.visit('/');
        cy.login('testuser', 'password');
        cy.url().should('contains','login')
    });
});
