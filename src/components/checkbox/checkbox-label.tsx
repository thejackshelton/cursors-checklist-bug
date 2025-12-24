import { type PropsOf, Slot, component$, useContext } from "@qwik.dev/core";
import { checkboxContextId } from "./checkbox-context";
type PublicCheckboxLabelProps = PropsOf<"label">;
/** Label component for the checkbox */
export const CheckboxLabel = component$((props: PublicCheckboxLabelProps) => {
  const context = useContext(checkboxContextId);
  const triggerId = `${context.localId}-trigger`;
  return (
    // Identifier for the checkbox label element
    <label {...props} ui-qds-checkbox-label for={triggerId}>
      <Slot />
    </label>
  );
});
