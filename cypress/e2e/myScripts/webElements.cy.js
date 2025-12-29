describe('Cypress Web Elements Test Suite', () => {

    it('Type in userName', () => {
        cy.visit('https://demoqa.com/');
        cy.once('uncaught: exception',()=>false);
        cy.contains('h5', 'Elements').click();
     cy.contains('span', 'Text Box').should('exist').click();
     cy.get('#userName').should('be.visible').type('abc');
     cy.get('#submit').click();
     cy.get('#name').should('have.text','abc');

  
    });

    it('Chek box testing',()=>{
               cy.visit('https://demoqa.com/');
        cy.once('uncaught: exception',()=>false);
        cy.contains('h5', 'Elements').click();
        cy.contains('span', 'Check Box').click();
        cy.get('.rct-collapse-btn').click();
        cy.contains('span', 'Desktop').should('be.visible')
         cy.contains('span', 'Desktop').click();
    });
})
