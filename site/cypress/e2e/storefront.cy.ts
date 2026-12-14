describe("KENDO FARM storefront", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("shows today's vegetables, price, stock, contact, and map details", () => {
    cy.contains("KENDO FARM").should("be.visible");
    cy.get("#harvest").scrollIntoView();
    cy.contains("กรีนโอ๊ค").should("be.visible");
    cy.contains("฿45").should("be.visible");
    cy.contains("เหลือ 12 ถุง").should("be.visible");
    cy.contains("พร้อมจัดส่ง").should("be.visible");
    cy.contains("081-931-1520").should("be.visible");
    cy.contains("เปิด Google Maps").should("have.attr", "href").and("include", "google.com/maps");
  });

  it("switches between Thai and English and opens the personal LINE profile", () => {
    cy.get("#harvest").scrollIntoView();
    cy.get('a[href*="line.me/R/ti/p/~kendozaza14271"]').first().should("be.visible");
    cy.get("button").contains(/^EN$/).click();
    cy.get("#harvest").scrollIntoView();
    cy.contains("TODAY'S HARVEST").should("be.visible");
    cy.contains("Green Oak").should("be.visible");
    cy.contains("Open LINE profile").should("be.visible");
    cy.get("button").contains(/^ไทย$/).click();
    cy.get("#top").scrollIntoView();
    cy.contains("ผักไฮโดรโปนิกส์").should("be.visible");
  });

  it("keeps the storefront within a mobile viewport", () => {
    cy.viewport(390, 844);
    cy.document().its("documentElement.scrollWidth").should("be.lte", 390);
    cy.get("#harvest").scrollIntoView();
    cy.contains("กรีนโอ๊ค").should("be.visible");
  });
});
