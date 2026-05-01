import { test, expect } from "@playwright/test";

// E2E tests for the Preregistro de asociado flow.
// Page under test: /registro-preregistro
// Component: standalone-preregistro/PreregistroRegistroForm.tsx

test.describe("Preregistro de asociado", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/registro-preregistro");
    await expect(
      page.getByRole("heading", { name: "Preregistro de asociado" }),
    ).toBeVisible();
  });

  test("TC-01 (positivo): envía el formulario con datos válidos", async ({
    page,
  }) => {
    await page.locator("#pr-nombre").fill("Emiliano");
    await page.locator("#pr-apellidopaterno").fill("Sanchez");
    await page.locator("#pr-apellidomaterno").fill("Moreno");
    await page.locator("#pr-fnac").fill("2003-05-12");
    await page.locator("#pr-sexo").selectOption("Masculino");
    await page.locator("#pr-curp").fill("SAME030512HDFNRL09");
    await page.locator("#pr-tel").fill("5512345678");

    await page.locator("#pr-m-nombre").fill("Maria");
    await page.locator("#pr-m-apellidopaterno").fill("Moreno");
    await page.locator("#pr-m-apellidomaterno").fill("Lopez");

    await page.locator("#pr-p-nombre").fill("Juan");
    await page.locator("#pr-p-apellidopaterno").fill("Sanchez");
    await page.locator("#pr-p-apellidomaterno").fill("Garcia");

    await page.locator("#pr-ce-relacion").selectOption("Madre");
    await page.locator("#pr-ce-tel").fill("5587654321");

    await page.locator("#pr-dir-calle-num").fill("Av. Reforma 123");
    await page.locator("#pr-dir-cp").fill("06600");
    await page.locator("#pr-dir-ciudad").fill("CDMX");
    await page.locator("#pr-dir-estado").fill("CDMX");

    await page.locator("#pr-med").fill("Sin antecedentes relevantes.");

    await page.getByRole("button", { name: "Enviar preregistro" }).click();

    await expect(
      page.getByText(/Solicitud (enviada|registrada)/i),
    ).toBeVisible();
    // Después del éxito el formulario se reinicia
    await expect(page.locator("#pr-nombre")).toHaveValue("");
  });

  test("TC-02 (negativo): muestra errores al enviar formulario vacío", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Enviar preregistro" }).click();

    await expect(page.getByText("El nombre es obligatorio")).toBeVisible();
    await expect(
      page.getByText("El apellido paterno es obligatorio"),
    ).toBeVisible();
    await expect(page.getByText("El CURP es obligatorio")).toBeVisible();
    await expect(page.getByText("El teléfono es obligatorio")).toBeVisible();

    // El formulario no debe haberse limpiado ni mostrado mensaje de éxito
    await expect(page.getByText(/Solicitud (enviada|registrada)/i)).toHaveCount(
      0,
    );
  });
});
