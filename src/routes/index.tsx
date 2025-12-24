import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Checklist } from "~/components/checklist";

export default component$(() => {
  const items = Array.from({ length: 4 }, (_, i) => `Item ${i + 1}`);

  return (
    <Checklist.Root data-testid="root">
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Checklist.SelectAll data-testid="main-trigger">
          <Checklist.SelectAllIndicator data-testid="main-indicator">
            <span data-check-icon>Checked</span>
            <span data-minus-icon>-</span>
          </Checklist.SelectAllIndicator>
        </Checklist.SelectAll>
      </div>
      <div style={{ marginLeft: "32px" }}>
        {items.map((item) => (
          <Checklist.Item
            style={{ marginBottom: "8px", marginTop: "8px" }}
            data-testid="item"
            key={item}
          >
            <Checklist.ItemTrigger data-testid="trigger">
              <Checklist.ItemIndicator data-testid="indicator">
                <span>Checked</span>
              </Checklist.ItemIndicator>
            </Checklist.ItemTrigger>
          </Checklist.Item>
        ))}
      </div>
    </Checklist.Root>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
