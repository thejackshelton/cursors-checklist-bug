# Reproduction Steps:

1. Run `pnpm install`
2. Run `pnpm dev`
3. Open [http://localhost:5173](http://localhost:5173) in your browser
4. Click the Select All checkbox (top level)
5. Notice how all get checked
6. Uncheck the Select All checkbox
7. Notice how only one of the items get unchecked, and it's at random.

## Expected Output

Clicking the Select All checkbox should check all items, and unclicking it should uncheck all items.

When the select all checkbox is checked, all items should be checked.
When the select all checkbox is unchecked, all items should be unchecked.
When the select all checkbox is in a mixed state, some items should be checked, and some should be unchecked.
When all items are checked, the select all checkbox should be checked.
