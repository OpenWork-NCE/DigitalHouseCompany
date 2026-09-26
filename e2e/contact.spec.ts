import { expect, test, type BrowserContext, type Page } from "@playwright/test";

/*
 * Turnstile is stubbed in the browser (the widget gets a token at once) and
 * the server action's outcome is chosen by the dhc-contact-simulation
 * cookie, honoured in development only (src/features/contact/simulation.ts).
 */
const turnstileStub = `window.turnstile = {
  render: function (el, options) { setTimeout(function () { options.callback("e2e-token"); }, 30); return "e2e"; },
  remove: function () {}
};`;

async function prepare(
  context: BrowserContext,
  page: Page,
  outcome: "success" | "failure",
  baseURL: string | undefined,
) {
  await context.addInitScript(() =>
    sessionStorage.setItem("dhc:preloaded", "1"),
  );
  await context.addCookies([
    {
      name: "dhc-contact-simulation",
      value: outcome,
      url: baseURL ?? "http://localhost:3000",
    },
  ]);
  await page.route("https://challenges.cloudflare.com/**", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: turnstileStub,
    }),
  );
}

const form = (page: Page) => page.locator("[data-contact-form]");
const field = (page: Page, label: string | RegExp) =>
  form(page).getByLabel(label, { exact: typeof label === "string" });

async function openForm(page: Page, path = "/contact") {
  await page.goto(path);
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await page.getByRole("tab", { name: "Send a message" }).click();
  await expect(form(page)).toBeVisible();
}

async function fillValid(page: Page) {
  await field(page, "Full name").fill("Jane Doe");
  await field(page, "Work email").fill("jane@acme.test");
  await field(page, "Company").fill("Acme");
  await field(page, "What can we help with?").selectOption("build");
  await field(page, "Your message").fill(
    "We would like to automate our quote follow-ups within the quarter.",
  );
  await form(page).getByRole("checkbox").check();
}

test.use({
  extraHTTPHeaders: { "Accept-Language": "en" },
  viewport: { width: 1280, height: 900 },
});

test.describe("contact form", () => {
  test("validates on the client and focuses the first error", async ({
    page,
    context,
    baseURL,
  }) => {
    await prepare(context, page, "success", baseURL);
    await openForm(page);
    await form(page).getByRole("button", { name: "Send message" }).click();

    const name = field(page, "Full name");
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    const describedBy = await name.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    await expect(page.locator(`[id="${describedBy}"]`)).toHaveText(
      "Please enter your name.",
    );
    for (const message of [
      "Please enter a valid email address.",
      "Please enter your company.",
      "Please choose a topic.",
      "Please tell us a little more (20 characters minimum).",
      "Please accept to continue.",
    ]) {
      await expect(form(page).getByText(message)).toBeVisible();
    }

    // A product is required once "Product demo" is chosen.
    await field(page, "What can we help with?").selectOption("product-demo");
    await form(page).getByRole("button", { name: "Send message" }).click();
    await expect(
      form(page).getByText("Please choose a product."),
    ).toBeVisible();
  });

  test("?product= selects Product demo and the product", async ({
    page,
    context,
    baseURL,
  }) => {
    await prepare(context, page, "success", baseURL);
    await page.goto("/contact?product=jurisis");
    await expect(
      page.getByRole("tab", { name: "Send a message" }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(field(page, "What can we help with?")).toHaveValue(
      "product-demo",
    );
    await expect(field(page, "Product")).toHaveValue("jurisis");
  });

  test("?topic= preselects the topic", async ({ page, context, baseURL }) => {
    await prepare(context, page, "success", baseURL);
    await page.goto("/contact?topic=build");
    await expect(field(page, "What can we help with?")).toHaveValue("build");
    await page.goto("/contact?topic=invest");
    await expect(field(page, "What can we help with?")).toHaveValue("other");
  });

  test("a valid message is sent", async ({ page, context, baseURL }) => {
    await prepare(context, page, "success", baseURL);
    await openForm(page);
    await fillValid(page);
    await form(page).getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("[data-contact-success]")).toBeVisible();
    await expect(
      page.locator("[data-contact-success]").getByRole("heading"),
    ).toHaveText("Message sent.");
    await expect(page.locator("[data-sonner-toast]")).toContainText(
      "Message sent.",
    );
  });

  test("a failed delivery keeps the form and explains", async ({
    page,
    context,
    baseURL,
  }) => {
    await prepare(context, page, "failure", baseURL);
    await openForm(page);
    await fillValid(page);
    await form(page).getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("[data-contact-failure]")).toHaveText(
      "Your message couldn’t be sent. Please try again, or write to us at hello@dhcompany.pro.",
    );
    await expect(field(page, "Full name")).toHaveValue("Jane Doe");
    await expect(page.locator("[data-contact-success]")).toHaveCount(0);
  });

  test("a filled honeypot gets a neutral answer", async ({
    page,
    context,
    baseURL,
  }) => {
    // Even with a failing delivery, the bot sees a success and nothing is sent.
    await prepare(context, page, "failure", baseURL);
    await openForm(page);
    await fillValid(page);
    await form(page)
      .locator('input[name="website"]')
      .fill("https://spam.test", { force: true });
    await form(page).getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("[data-contact-success]")).toBeVisible();
    await expect(page.locator("[data-contact-failure]")).toHaveCount(0);
  });
});

test.describe("contact tabs", () => {
  test("are a keyboard tablist", async ({ page, context, baseURL }) => {
    await prepare(context, page, "success", baseURL);
    await page.goto("/contact");
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    const book = page.getByRole("tab", { name: "Book a call" });
    const message = page.getByRole("tab", { name: "Send a message" });
    await expect(book).toHaveAttribute("aria-selected", "true");
    await book.focus();
    await page.keyboard.press("ArrowRight");
    await expect(message).toBeFocused();
    await expect(message).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toBeVisible();
    await page.keyboard.press("Home");
    await expect(book).toHaveAttribute("aria-selected", "true");
  });

  test("load nothing from Brevo before the visitor asks", async ({
    page,
    context,
    baseURL,
  }) => {
    await prepare(context, page, "success", baseURL);
    const brevo: string[] = [];
    page.on("request", (request) => {
      if (/brevo/i.test(request.url())) brevo.push(request.url());
    });
    await page.goto("/contact");
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    await page.waitForTimeout(800);
    expect(brevo).toEqual([]);
    await expect(page.locator("[data-calendar-frame]")).toHaveCount(0);

    const show = page.locator("[data-show-calendar]");
    if (await show.count()) {
      await show.click();
      await expect(page.locator("[data-calendar-frame]")).toHaveCount(1);
    } else {
      // No booking URL configured: the tab points to the form instead.
      await page
        .locator("[data-calendar-unavailable]")
        .getByRole("button")
        .click();
      await expect(
        page.getByRole("tab", { name: "Send a message" }),
      ).toHaveAttribute("aria-selected", "true");
    }
  });
});
