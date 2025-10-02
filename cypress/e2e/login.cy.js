describe("Login", () => {
  beforeEach(() => {
    cy.visit("/")
  });

  it("Deve logar com sucesso", () => {
    cy.fixture("users").then(({ validUser }) => {
      cy.cartMenu()
      cy.login(validUser.email, validUser.password);
      cy.get("#user-name").should("have.text", validUser.userName)
    })
  })

  it("Deve exibir erro ao logar com credenciais inválidas", () => {
    cy.fixture("users").then(({ invalidUser }) => {
      cy.cartMenu()
      cy.login(invalidUser.email, invalidUser.password)
      cy.validateError("Email ou senha não estão corretos.")
    })
  })

  it("Deve validar campo obrigatório de email", () => {
    cy.cartMenu()
    cy.get('[data-testid="txtPassword"]').type("123456")
    cy.get('[data-testid="btnEntrar"]').click()
    cy.get('[data-testid="lblInvalidEmail"]').should("be.visible").and("have.text", "Por favor, insira um email válido.")
  })

  it("Deve validar campo obrigatório de senha", () => {
    cy.cartMenu()
    cy.get('[data-testid="txtEmail"]').type("teste@qa.com")
    cy.get('[data-testid="btnEntrar"]').click()
    cy.get('[data-testid="lblRequiredSenha"]') .should("be.visible").and("have.text", "Por favor, insira a senha.")
  })
})

//npx cypress run --record --key 924e3bd4-d298-4a8e-90d6-cf04967f79ce
